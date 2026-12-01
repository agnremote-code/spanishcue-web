// La vendimia · Bodega Tres Lunas in three.js: the valley floor, the vine
// rows heavy with black grapes, the stone winery with its hall of barrels,
// the press house with old Remedios, the stone tubs, the scale, the field
// kitchen, the long table under the pergola, the tractor shed, the cabins,
// the old vineyard, the shepherd's hill, the slopes of vines beyond, the
// sierra de Arcón and a sky that darkens through the day until the storm
// breaks at eight. Everything solid is drawn from layout.mjs, so what you see
// is what you bump into. In realistic mode the ground, stone, wood and tiles
// are photographic surfaces (app/mundo-real) and the people get real bodies
// (enableRealPeople, called by World3D before this runs).
import * as THREE from 'three';
import { batchStatic, canvas, random } from '../noche-abierta/build3d';
import { addBlobShadow, animatePerson, createPerson, setMood, setPose, type Look, type Person } from '../noche-abierta/people3d';
import { fitSurfaces, surface } from '../mundo-real/real3d';
import {
  ALMENDROS, ALMENDROS_ROWS, CATAS, CHATTER, CROWD, DESPACHO, DOORS, FILLERS, FURNITURE, HILL, KITCHEN, LAGAR, NAVE, OLD_VINES, PATIO, PERGOLA,
  SCENES, SHED, TRACK, VINE_ROWS, WALKERS, WALLS, WINERY, footprint, walkerAt, type Walker,
} from './layout.mjs';

export type Npc = { person: Person; scene?: string; main?: boolean; x: number; z: number; y: number; heading: number; baseMood: string; seated?: boolean; talk?: string; key?: string; body?: string; seed: number; angryUntil?: number; kids?: number };
export type Mover = { walker: Walker; person: Person; offset: number; x: number; z: number; moving?: boolean; body?: string; seed: number; key: string; angryUntil?: number; heading?: number };
export type Spot = { id: string; group: THREE.Group; ring: THREE.Mesh; gem: THREE.Mesh; material: THREE.MeshBasicMaterial };
export type Body = { x: number; z: number; radius?: number; who: Npc | Mover };
export type Vendimia = {
  npcs: Npc[];
  movers: Mover[];
  spots: Spot[];
  animate: (t: number, dt: number, px: number, pz: number, camera: THREE.Camera) => void;
  setSceneMood: (id: string | null, mood: string | null) => void;
  /** The sky follows the day: 0 a clear autumn morning, 1 the storm on top of the valley, 2 the storm breaking. */
  setSky: (phase: number) => void;
  bodies: () => Body[];
  say: (who: Npc | Mover, text: string, seconds?: number, yell?: boolean) => void;
  /** Called with the strength of every flash of lightning (the lesson plays the thunder). */
  onThunder: (fn: (k: number) => void) => void;
};

// People currently speaking in an open scene.
export const talking = new WeakSet<Person>();

const std = (color: string, roughness = 0.85, metalness = 0, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
const B = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const C = (rt: number, rb: number, h: number, s = 14) => new THREE.CylinderGeometry(rt, rb, h, s);
function add(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0, ry = 0) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true;
  parent.add(m);
  return m;
}
function sign(text: string, bg = '#3a2a1a', fg = '#f4e8c8', w = 512, h = 128, font = 'Georgia, serif') {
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
// Rows of vines seen from far away, for the slopes beyond the valley.
function slopeTexture(seed: number) {
  const t = canvas(512, 512, ctx => {
    const rnd = random(seed);
    ctx.fillStyle = '#7a6040'; ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 16) {
      ctx.fillStyle = `rgb(${60 + Math.floor(rnd() * 30)},${92 + Math.floor(rnd() * 30)},${38 + Math.floor(rnd() * 16)})`;
      ctx.fillRect(0, y + 3, 512, 9);
      for (let x = 0; x < 512; x += 6) if (rnd() < 0.18) { ctx.fillStyle = rnd() < 0.5 ? '#a88a2a' : '#7a2a1a'; ctx.fillRect(x, y + 4 + rnd() * 6, 4, 3); }
    }
  }, true);
  t.repeat.set(6, 6);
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
// The seventeen who talk, in the order of CROWD and invitados.mjs, dressed
// for a hot autumn day in the vines (hats, caps, old shirts).
const CROWD_LOOKS: Look[] = [
  Lk('#d8a882', 'adult', 'm', 'short', '#3a2a1a', 'shirt', '#2a4a8a', 'pants', '#3a3028', ['cap'], 301), // Paco
  Lk('#f0d6c0', 'adult', 'f', 'bob', '#2a1a12', 'jacket', '#e8e0d0', 'jeans', '#24304a', ['glasses'], 302), // Celia
  Lk('#c99468', 'adult', 'm', 'bald', '#3a2a1a', 'apron', '#3a2a2a', 'pants', '#2a2a2a', ['beard'], 303), // Óscar
  Lk('#e2b896', 'teen', 'm', 'curly', '#3a2416', 'shirt', '#8a2a5a', 'jeans', '#24304a', [], 304), // Fabián
  Lk('#dcae88', 'elderly', 'f', 'bun', '#e8e8e8', 'sweater', '#7a5a8a', 'skirt', '#3a2a2a', ['earrings'], 305), // Nieves
  Lk('#a8724e', 'adult', 'f', 'ponytail', '#120d0b', 'apron', '#f4f0ea', 'pants', '#2a2a30', [], 306), // Tere
  Lk('#e8c0a0', 'elderly', 'm', 'cap', '#d8d8d8', 'shirt', '#c8b890', 'pants', '#4a3a2a', ['mustache'], 307), // Don Abel
  Lk('#f0d0b4', 'adult', 'f', 'long', '#6a3a1a', 'shirt', '#3a8a8a', 'jeans', '#24304a', ['earrings'], 308), // Martina
  Lk('#a8724e', 'adult', 'm', 'short', '#120d0b', 'shirt', '#5a5a5a', 'pants', '#2a3a5a', ['mustache', 'cap'], 309), // Chuy
  Lk('#3a2418', 'young', 'm', 'buzz', '#120d0b', 'shirt', '#e8a020', 'pants', '#2a2a30', [], 310), // Adama
  Lk('#e8c0a0', 'young', 'f', 'ponytail', '#c89050', 'shirt', '#c84a3a', 'shorts', '#2a3a2a', ['hat'], 311), // Ruth
  Lk('#a8724e', 'young', 'm', 'short', '#120d0b', 'shirt', '#3a6a3a', 'jeans', '#24304a', ['cap'], 312), // Wilmer
  Lk('#f0d6c0', 'adult', 'm', 'short', '#5a3a1a', 'shirt', '#9ab0c8', 'pants', '#3a3028', ['glasses', 'hat'], 313), // Iñaki
  Lk('#c48f69', 'adult', 'm', 'short', '#5a5a5a', 'jacket', '#4a4a3a', 'pants', '#2a2a2a', ['mustache'], 314), // Ernesto
  Lk('#e2b896', 'adult', 'f', 'long', '#2a1a12', 'shirt', '#e8e0d0', 'jeans', '#24304a', ['hat'], 315), // Sole
  Lk('#dcae88', 'adult', 'f', 'curly', '#8a5a2a', 'shirt', '#6a8a4a', 'pants', '#3a3028', ['glasses', 'hat'], 316), // Hilda
  Lk('#b9825c', 'young', 'm', 'curly', '#2a1a12', 'sweater', '#8a6a4a', 'pants', '#3a3028', ['hat'], 317), // Rufo
];
const PICKERS: Look[] = [
  Lk('#c99468', 'adult', 'f', 'braids', '#120d0b', 'shirt', '#d84a6a', 'pants', '#2a2a30', ['hat'], 501),
  Lk('#8d5a3c', 'adult', 'm', 'short', '#120d0b', 'shirt', '#3a5a8a', 'jeans', '#24304a', ['cap'], 502),
  Lk('#e8c0a0', 'young', 'f', 'ponytail', '#6a2a18', 'shirt', '#e0c040', 'shorts', '#2a2a30', ['hat'], 503),
  Lk('#a8724e', 'old', 'm', 'short', '#9a9a9a', 'shirt', '#c8b890', 'pants', '#3a3028', ['hat', 'mustache'], 504),
  Lk('#5a3a28', 'young', 'm', 'buzz', '#120d0b', 'shirt', '#e86a2a', 'pants', '#2a2a2a', [], 505),
  Lk('#dcae88', 'adult', 'f', 'bun', '#3a2416', 'shirt', '#5a8a6a', 'jeans', '#24304a', ['hat'], 506),
  Lk('#c48f69', 'adult', 'm', 'curly', '#2a1a12', 'shirt', '#f4f0ea', 'pants', '#3a3028', ['cap'], 507),
  Lk('#f0d6c0', 'old', 'f', 'bob', '#c8c8c8', 'sweater', '#8a3a3a', 'skirt', '#2a2a2a', ['glasses'], 508),
  Lk('#b9825c', 'child', 'f', 'ponytail', '#120d0b', 'shirt', '#e04080', 'shorts', '#2a2a30', [], 509),
  Lk('#e2b896', 'elderly', 'm', 'cap', '#e8e8e8', 'shirt', '#4a5a6a', 'pants', '#2a2a2a', ['beard'], 510),
];

// ---------------------------------------------------------------- spots
function buildSpot(id: string, x: number, z: number): Spot {
  const group = new THREE.Group();
  group.position.set(x, 0.04, z);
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
// The dome: a clear blue autumn sky that turns grey, then nearly black, with
// the storm rolling in from the sierra in the north (-z).
function skyDome() {
  const geo = new THREE.SphereGeometry(SKY_R * 1.02, 48, 24);
  const material = new THREE.ShaderMaterial({
    uniforms: { uStorm: { value: 0 }, uFlash: { value: 0 } },
    vertexShader: 'varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      varying vec3 vDir; uniform float uStorm; uniform float uFlash;
      void main() {
        float h = clamp(vDir.y, -0.1, 1.0);
        vec3 zenithClear = vec3(0.24, 0.46, 0.82), horizonClear = vec3(0.74, 0.84, 0.94);
        vec3 zenithStorm = vec3(0.10, 0.11, 0.13), horizonStorm = vec3(0.30, 0.30, 0.31);
        float north = clamp(-vDir.z * 0.8 + 0.4, 0.0, 1.0);
        float s = clamp(uStorm * (0.65 + north * 0.6), 0.0, 1.0);
        vec3 zenith = mix(zenithClear, zenithStorm, s), horizon = mix(horizonClear, horizonStorm, s);
        vec3 col = mix(horizon, zenith, pow(max(h, 0.0), 0.55));
        // A warm dusk glow in the west early in the storm, gone when it breaks.
        float west = max(0.0, -vDir.x) * exp(-max(h, 0.0) * 7.0);
        col += west * vec3(0.35, 0.16, 0.05) * clamp(uStorm * 1.6, 0.0, 1.0) * (1.0 - clamp((uStorm - 0.7) * 3.0, 0.0, 1.0));
        col += uFlash * vec3(0.55, 0.6, 0.75);
        if (vDir.y < 0.0) col = mix(horizon * 0.8, vec3(0.2), 0.3);
        gl_FragColor = vec4(col, 1.0);
      }`,
    side: THREE.BackSide, depthWrite: false, fog: false,
  });
  const dome = new THREE.Mesh(geo, material);
  dome.renderOrder = -4;
  dome.frustumCulled = false;
  return { dome, material };
}
// Soft clouds painted once; a deck of them gathers over the sierra and spreads.
function cloudTexture(seed: number) {
  const t = canvas(512, 256, ctx => {
    const rnd = random(seed);
    ctx.clearRect(0, 0, 512, 256);
    for (let i = 0; i < 70; i++) {
      const x = 60 + rnd() * 392, y = 90 + (rnd() - 0.5) * 90, r = 30 + rnd() * 60;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
  });
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
// The sierra de Arcón to the north and lower hills all round, hazy blue.
function mountains(low: boolean) {
  const group = new THREE.Group();
  const near = new THREE.MeshBasicMaterial({ color: '#5a6a72', fog: false });
  const far = new THREE.MeshBasicMaterial({ color: '#7d8c96', fog: false });
  const rock = new THREE.MeshBasicMaterial({ color: '#4a5258', fog: false });
  const rnd = random(1931);
  const n = low ? 16 : 28;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rnd() * 0.12;
    const north = Math.cos(a) < -0.3; // -z: the sierra
    const r = north ? 250 + rnd() * 40 : 300 + rnd() * 60;
    const h = north ? 70 + rnd() * 60 : 18 + rnd() * 22;
    const w = north ? 90 + rnd() * 60 : 110 + rnd() * 80;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(w / 2, h, 6, 1), north ? near : far);
    cone.position.set(Math.sin(a) * r, h / 2 - 4, Math.cos(a) * r);
    cone.rotation.y = rnd() * Math.PI;
    group.add(cone);
    if (north && rnd() < 0.6) {
      const crag = new THREE.Mesh(new THREE.ConeGeometry(w * 0.16, h * 0.3, 5, 1), rock);
      crag.position.set(cone.position.x + (rnd() - 0.5) * 20, h * 0.78 - 4, cone.position.z);
      group.add(crag);
    }
  }
  group.renderOrder = -1;
  return group;
}

// ---------------------------------------------------------------- the winery
export function buildVendimia(scene: THREE.Scene, opts: { low: boolean; shadows: boolean; real: boolean }): Vendimia {
  const real = opts.real;
  const world = new THREE.Group();
  world.name = 'tres-lunas';
  scene.add(world);
  const statics = new THREE.Group();
  world.add(statics);
  const keep: THREE.Object3D[] = [];

  // Materials: photographic in realistic mode, plain colours on phones.
  const soil = real ? surface('sand_01', '#a88a6a') : std('#8a6e50', 0.98);
  const grass = real ? surface('leafy_grass', '#9aa070') : std('#7a8a4a', 0.98);
  const gravel = real ? surface('cobblestone_floor_04', '#b8a890') : std('#a89878', 0.95);
  const cobbles = real ? surface('cobblestone_floor_04', '#c8b8a0') : std('#a8987e', 0.92);
  const wood = real ? surface('wood_planks', '#8a6a4a') : std('#7a5a3a', 0.8);
  const darkWood = real ? surface('wood_table_001', '#6a4a30') : std('#5a3a22', 0.75);
  const stone = real ? surface('concrete_wall_008', '#c8b89a') : std('#b8a888', 0.92);
  const plaster = real ? surface('plastered_wall_04', '#e8dcc8') : std('#e0d4c0', 0.92);
  const tile = real ? surface('red_brick_03', '#b86a4a') : std('#a8583a', 0.85);
  const tin = real ? surface('metal_plate', '#9aa0a4', { metalness: 0.5 }) : std('#8a9098', 0.5, 0.5);
  const floorStone = real ? surface('concrete_floor_02', '#a89880') : std('#8a7a68', 0.95);
  const metal = std('#7a8088', 0.4, 0.7), dark = std('#1e2024', 0.7), white = std('#ecebe6', 0.6);
  const oak = std('#8a5a32', 0.7), hoop = std('#3a3a3a', 0.5, 0.6), rockMat = std('#8a8070', 0.95);
  const marble = std('#e8e4dc', 0.35), cloth = std('#f2ece0', 0.95), wine = std('#5a0a1a', 0.2), glass = std('#d8e8e0', 0.05, 0, { transparent: true, opacity: 0.45 });
  const trunkMat = std('#4a3a2a', 0.95), leafMat = std('#4a6a2a', 0.9), oliveLeaf = std('#6a7a50', 0.9), wool = std('#efe8da', 1), woolDark = std('#3a3430', 1);
  const grapeMat = std('#2a1430', 0.45);
  const plastic = std('#2a6a3a', 0.6), plasticRed = std('#b8302a', 0.6);
  const ember = new THREE.MeshStandardMaterial({ color: '#ff6a20', emissive: '#ff4a10', emissiveIntensity: 1.4, roughness: 0.6 });
  const lampMat = new THREE.MeshStandardMaterial({ color: '#fff4d8', emissive: '#ffd890', emissiveIntensity: 1.6, roughness: 0.4 });

  // ------------------------------------------------------------ the ground
  const ground = add(statics, B(820, 0.2, 820), grass, 0, -0.1, -20); ground.castShadow = false;
  // Bare soil under every block of vines and on the track.
  const soilPatch = (x0: number, x1: number, z0: number, z1: number, mat: THREE.Material, y = 0.006) => { const m = add(statics, B(x1 - x0, 0.02, z1 - z0), mat, (x0 + x1) / 2, y, (z0 + z1) / 2); m.castShadow = false; return m; };
  soilPatch(-46, 46, -74, -12, soil, 0.004);
  soilPatch(ALMENDROS.x0 - 4, ALMENDROS.x1, ALMENDROS.z0, ALMENDROS.z1, soil, 0.004);
  soilPatch(TRACK.x0, TRACK.x1, TRACK.z0, TRACK.z1, gravel, 0.01);
  soilPatch(PATIO.x0, PATIO.x1, PATIO.z0, PATIO.z1, cobbles, 0.012);
  soilPatch(-3, 3, PATIO.z1, 60, gravel, 0.01); // the drive from the gate
  soilPatch(-3, 3, -10, PATIO.z0, gravel, 0.01); // the lane from the patio to the vines
  soilPatch(LAGAR.x0, 22, LAGAR.z0, LAGAR.z1, floorStone, 0.014);
  soilPatch(12, 24, 15, 27, gravel, 0.01);
  soilPatch(WINERY.x0, WINERY.x1, WINERY.z0, WINERY.z1, floorStone, 0.016);
  soilPatch(KITCHEN.x0, KITCHEN.x1, KITCHEN.z0, KITCHEN.z1, floorStone, 0.014);
  soilPatch(PERGOLA.x0, PERGOLA.x1, PERGOLA.z0, PERGOLA.z1, gravel, 0.012);
  soilPatch(SHED.x0 - 4, SHED.x1, SHED.z0, SHED.z1, floorStone, 0.014);
  soilPatch(-56, -32, 26, 50, soil, 0.008);
  // The road beyond the gate.
  const road = add(statics, B(6, 0.02, 200), real ? surface('asphalt_02', '#6a6460') : std('#4a4642', 0.95), 0, 0.004, 158); road.castShadow = false;

  // The slopes beyond the valley: vines on terraces climbing towards the sierra.
  const slopes: [number, number, number, number, number, number][] = [
    // x, z, width (along the valley edge), depth (away from it, rising), tilt (x rotation), turn (y).
    // Each low edge stays outside BOUNDS and below the ground, so no slope ever cuts into the valley.
    [0, -170, 420, 170, 0.22, 0], [-160, -40, 360, 170, 0.2, Math.PI / 2], [160, -40, 360, 170, 0.2, -Math.PI / 2],
  ];
  slopes.forEach(([x, z, w, d, tilt, turn], i) => {
    const mat = new THREE.MeshStandardMaterial({ map: slopeTexture(40 + i), roughness: 1 });
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = turn; world.add(g);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
    m.rotation.x = -Math.PI / 2 + tilt; m.position.set(0, Math.sin(tilt) * d / 2 - 1.5, 0); m.receiveShadow = false;
    g.add(m); keep.push(m);
  });

  // ------------------------------------------------------------ walls
  const insideRect = (r: { x0: number; x1: number; z0: number; z1: number }, x: number, z: number) => x >= r.x0 - 0.01 && x <= r.x1 + 0.01 && z >= r.z0 - 0.01 && z <= r.z1 + 0.01;
  for (const seg of WALLS as [number, number, number, number, string][]) {
    const [x0, z0, x1, z1, kind] = seg;
    const len = Math.hypot(x1 - x0, z1 - z0), mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
    const ang = x0 === x1 ? 0 : Math.PI / 2;
    if (kind === 'rail') {
      // The wire fence of Los Almendros: posts and three wires.
      const n = Math.max(1, Math.round(len / 2.5));
      for (let k = 0; k <= n; k++) add(statics, B(0.1, 1.3, 0.1), wood, x0 + (x1 - x0) * k / n, 0.65, z0 + (z1 - z0) * k / n);
      for (const y of [0.45, 0.8, 1.15]) add(statics, B(0.02, 0.02, len), metal, mx, y, mz, ang).castShadow = false;
      continue;
    }
    const winery = insideRect(WINERY, mx, mz);
    if (kind === 'inner') { add(statics, B(0.2, 3.3, len), plaster, mx, 1.65, mz, ang); continue; }
    if (winery) add(statics, B(0.3, 5.0, len), stone, mx, 2.5, mz, ang);
    else add(statics, B(0.3, 3.9, len), tin, mx, 1.95, mz, ang); // the shed
  }
  // Lintels over the doors, so the walls run on above them.
  for (const d of DOORS) {
    const inner = d.x === NAVE.x0;
    const top = inner ? 3.3 : 5.0, from = inner ? 2.3 : 3.2;
    add(statics, B(0.3, top - from, d.w), inner ? plaster : stone, d.x, (top + from) / 2, d.z);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(inner ? 1.5 : 2.6, inner ? 0.26 : 0.42), new THREE.MeshBasicMaterial({ map: sign(d.label, '#3a2418', '#f2e2c0', 1024, 160, 'Georgia, serif'), toneMapped: false }));
    m.position.set(d.x + 0.17, inner ? 2.55 : 3.6, d.z); m.rotation.y = Math.PI / 2; world.add(m); keep.push(m);
  }
  // The winery roof: clay tiles on a gable along x; inside, beams in the hall and low ceilings in the rooms.
  {
    const cx = (WINERY.x0 + WINERY.x1) / 2, cz = (WINERY.z0 + WINERY.z1) / 2, w = WINERY.x1 - WINERY.x0 + 0.8, d = WINERY.z1 - WINERY.z0 + 0.8;
    const half = d / 2, rise = 2.2, slope = Math.hypot(half, rise);
    for (const s of [-1, 1]) {
      const plane = add(world, B(w, 0.18, slope), tile, cx, 5.0 + rise / 2, cz + s * half / 2);
      plane.rotation.x = s * Math.atan2(rise, half);
      keep.push(plane);
    }
    for (const s of [-1, 1]) { const gable = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-half, 0), new THREE.Vector2(half, 0), new THREE.Vector2(0, rise)])), stone); gable.position.set(s < 0 ? WINERY.x0 : WINERY.x1, 5.0, cz); gable.rotation.y = s < 0 ? -Math.PI / 2 : Math.PI / 2; gable.castShadow = true; world.add(gable); keep.push(gable); }
    const ceilingMat = real ? surface('ceiling_interior', '#d8ccb8') : std('#c8bca8', 0.95);
    const hallCeiling = add(statics, B(NAVE.x1 - NAVE.x0 - 0.3, 0.06, NAVE.z1 - NAVE.z0 - 0.3), darkWood, (NAVE.x0 + NAVE.x1) / 2, 4.95, (NAVE.z0 + NAVE.z1) / 2); hallCeiling.castShadow = false;
    for (let z = NAVE.z0 + 2; z < NAVE.z1; z += 3) add(statics, B(NAVE.x1 - NAVE.x0 - 0.3, 0.25, 0.22), darkWood, (NAVE.x0 + NAVE.x1) / 2, 4.8, z).castShadow = false;
    for (const r of [CATAS, DESPACHO]) { const c = add(statics, B(r.x1 - r.x0 - 0.3, 0.06, r.z1 - r.z0 - 0.3), ceilingMat, (r.x0 + r.x1) / 2, 3.32, (r.z0 + r.z1) / 2); c.castShadow = false; }
    // Small windows on the north and south walls, glowing a little from outside.
    const win = std('#2a3a40', 0.1, 0.3);
    for (const x of [-30, -20, -16]) for (const z of [WINERY.z0 - 0.16, WINERY.z1 + 0.16]) add(statics, B(1.0, 1.0, 0.04), win, x, 3.4, z).castShadow = false;
  }
  // The roofs of the press house, the kitchen and the shed; the pergola of vines.
  const roofOver = (r: { x0: number; x1: number; z0: number; z1: number }, y: number, mat: THREE.Material, pad = 0.6) => { const m = add(world, B(r.x1 - r.x0 + pad, 0.14, r.z1 - r.z0 + pad), mat, (r.x0 + r.x1) / 2, y, (r.z0 + r.z1) / 2); m.rotation.x = 0.03; keep.push(m); return m; };
  roofOver(LAGAR, 4.8, tile);
  roofOver(KITCHEN, 3.5, tin);
  roofOver(SHED, 4.05, tin, 0.4);
  {
    for (let x = PERGOLA.x0; x <= PERGOLA.x1 + 0.01; x += 6) add(statics, B(0.14, 0.14, PERGOLA.z1 - PERGOLA.z0), darkWood, x, 2.95, (PERGOLA.z0 + PERGOLA.z1) / 2).castShadow = false;
    for (let z = PERGOLA.z0 + 0.3; z <= PERGOLA.z1; z += 1.2) add(statics, B(PERGOLA.x1 - PERGOLA.x0, 0.08, 0.08), darkWood, (PERGOLA.x0 + PERGOLA.x1) / 2, 3.05, z).castShadow = false;
    const n = opts.low ? 70 : 160;
    const canopy = new THREE.InstancedMesh(B(1, 0.25, 1), leafMat, n);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(); const r2 = random(77);
    for (let i = 0; i < n; i++) { p.set(PERGOLA.x0 + r2() * (PERGOLA.x1 - PERGOLA.x0), 3.18 + r2() * 0.12, PERGOLA.z0 + r2() * (PERGOLA.z1 - PERGOLA.z0)); q.setFromEuler(new THREE.Euler(0, r2() * 3, 0)); const k = 0.9 + r2() * 1.4; s.set(k, 1, k * 0.8); canopy.setMatrixAt(i, m4.compose(p, q, s)); }
    canopy.castShadow = true; world.add(canopy); keep.push(canopy);
  }

  // ------------------------------------------------------------ the vines
  // Every row: a trunk every metre, the canopy on its wires and the black
  // bunches hanging under the leaves. Instanced, so thousands cost little.
  {
    const rows = VINE_ROWS as { x: number; z0: number; z1: number }[];
    const step = 1.1;
    let count = 0; for (const r of rows) count += Math.floor((r.z1 - r.z0) / step);
    // The canopy is a rough leafy blob per plant, not a box: rows read as vines
    // whose plants overlap unevenly, not as clipped hedges.
    const canopy = new THREE.IcosahedronGeometry(0.5, 1);
    canopy.scale(1, 0.8, step * 1.4);
    const leaves = new THREE.InstancedMesh(canopy, leafMat, count);
    const trunks = new THREE.InstancedMesh(C(0.05, 0.07, 0.62, 6), trunkMat, count);
    const bunchesPer = opts.low ? 1 : 2;
    const bunches = new THREE.InstancedMesh(new THREE.ConeGeometry(0.085, 0.2, 7), grapeMat, count * bunchesPer);
    const posts = new THREE.InstancedMesh(B(0.07, 1.5, 0.07), wood, rows.length * 4);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), col = new THREE.Color();
    const rr = random(1898);
    let i = 0, b = 0, pi = 0;
    for (const r of rows) {
      for (let k = 0; k < 4; k++) { p.set(r.x, 0.75, r.z0 + 0.1 + (r.z1 - r.z0 - 0.2) * k / 3); posts.setMatrixAt(pi++, m4.compose(p, q.identity(), s.set(1, 1, 1))); }
      const n = Math.floor((r.z1 - r.z0) / step);
      for (let k = 0; k < n; k++) {
        const z = r.z0 + step * (k + 0.5);
        p.set(r.x, 1.0 + rr() * 0.1, z + (k === 0 || k === n - 1 ? 0 : (rr() - 0.5) * 0.2)); q.setFromEuler(new THREE.Euler((rr() - 0.5) * 0.12, (rr() - 0.5) * 0.12, (rr() - 0.5) * 0.12)); s.set(0.5 * (0.85 + rr() * 0.15), 0.8 + rr() * 0.35, k === 0 || k === n - 1 ? 0.7 : 0.85 + rr() * 0.25);
        leaves.setMatrixAt(i, m4.compose(p, q, s));
        const autumn = rr();
        col.set(autumn < 0.12 ? '#a88a2a' : autumn < 0.18 ? '#8a3a20' : autumn < 0.5 ? '#4a6a2a' : '#5a7a30');
        leaves.setColorAt(i, col);
        p.set(r.x, 0.31, z); trunks.setMatrixAt(i, m4.compose(p, q.identity(), s.set(1, 1, 1)));
        for (let j = 0; j < bunchesPer; j++) {
          p.set(r.x + (j ? 0.16 : -0.16), 0.52 + rr() * 0.08, z + (rr() - 0.5) * 0.6); q.setFromEuler(new THREE.Euler(Math.PI, 0, 0));
          bunches.setMatrixAt(b++, m4.compose(p, q, s.set(1, 1, 1)));
        }
        i++;
      }
    }
    for (const mesh of [leaves, trunks, bunches, posts]) { mesh.castShadow = mesh !== bunches; mesh.receiveShadow = true; world.add(mesh); keep.push(mesh); }
    // Los Almendros: neat clone rows with a black drip line, lighter and all the same.
    const al = ALMENDROS_ROWS as { x: number; z0: number; z1: number }[];
    let acount = 0; for (const r of al) acount += Math.floor((r.z1 - r.z0) / 1.0);
    const aleaves = new THREE.InstancedMesh(B(0.5, 0.8, 0.98), std('#7a9a3a', 0.9), acount);
    let ai = 0;
    for (const r of al) {
      const n = Math.floor((r.z1 - r.z0) / 1.0);
      for (let k = 0; k < n; k++) { p.set(r.x, 1.0, r.z0 + k + 0.5); aleaves.setMatrixAt(ai++, m4.compose(p, q.identity(), s.set(1, 1, 1))); }
      add(statics, B(0.03, 0.03, r.z1 - r.z0), dark, r.x, 0.35, (r.z0 + r.z1) / 2).castShadow = false;
    }
    aleaves.castShadow = true; world.add(aleaves); keep.push(aleaves);
  }

  // ------------------------------------------------------------ furniture
  const anim = { flames: [] as THREE.Mesh[], wheel: null as THREE.Object3D | null };
  const rnd = random(7);
  const barrelGeo = (r: number, h: number) => { const g = new THREE.CylinderGeometry(r * 0.88, r * 0.88, h, 16, 4); const pos = g.attributes.position; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / (h / 2); const k = 1 + 0.14 * (1 - y * y); pos.setX(i, pos.getX(i) * k); pos.setZ(i, pos.getZ(i) * k); } g.computeVertexNormals(); return g; };
  const barrel = (parent: THREE.Object3D, x: number, y: number, z: number, lying: boolean, r = 0.42, h = 0.95) => {
    const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
    if (lying) g.rotation.x = Math.PI / 2;
    add(g, barrelGeo(r, h), oak);
    for (const k of [-0.36, 0.36]) add(g, C(r * 1.02, r * 1.02, 0.05, 16), hoop, 0, k * h, 0).castShadow = false;
    return g;
  };
  for (const item of FURNITURE as { type: string; x: number; z: number; w: number; d: number; rot?: number; color?: string; old?: boolean }[]) {
    const f = footprint(item), w = f.x1 - f.x0, d = f.z1 - f.z0, x = item.x, z = item.z;
    const g = new THREE.Group(); g.position.set(x, 0, z); statics.add(g);
    const face = ((item.rot ?? 0) * Math.PI) / 2;
    switch (item.type) {
      case 'pillar': add(g, B(w, 2.6, d), stone, 0, 1.3); add(g, new THREE.SphereGeometry(w * 0.42, 12, 8), stone, 0, 2.85); break;
      case 'sign': {
        for (const a of [-1.4, 1.4]) add(g, B(0.14, 2.3, 0.14), darkWood, a, 1.15, 0);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.0), new THREE.MeshStandardMaterial({ map: sign('BODEGA TRES LUNAS\nvalle de Peñaclara · desde 1931', '#3a1e14', '#f2e2c0', 1024, 340), roughness: 0.9 }));
        m.position.set(0, 1.8, 0.08); g.add(m); keep.push(m);
        break;
      }
      case 'olive': case 'oak': {
        const t = add(g, C(0.22, 0.38, 2.4, 8), trunkMat, 0, 1.2, 0); t.rotation.z = (rnd() - 0.5) * 0.3;
        for (let k = 0; k < 5; k++) { const c = add(g, new THREE.SphereGeometry(item.type === 'oak' ? 1.8 : 1.3, 9, 6), item.type === 'oak' ? leafMat : oliveLeaf, (rnd() - 0.5) * 2, 2.8 + rnd() * 0.8, (rnd() - 0.5) * 2); c.scale.y = 0.55; }
        break;
      }
      case 'well': add(g, C(w / 2, w / 2, 0.85, 18), stone, 0, 0.42); add(g, C(w / 2 - 0.12, w / 2 - 0.12, 0.02, 18), std('#0a1418', 0.1, 0.4), 0, 0.84).castShadow = false;
        for (const a of [-1, 1]) add(g, B(0.1, 1.6, 0.1), darkWood, a * (w / 2 - 0.05), 1.5, 0); add(g, C(0.05, 0.05, w, 8), darkWood, 0, 2.2, 0).rotation.z = Math.PI / 2; break;
      case 'boxes': {
        const n = Math.max(1, Math.round(w / 0.6));
        for (let k = 0; k < n; k++) for (let y = 0; y < 2; y++) { add(g, B(0.56, 0.28, d * 0.9), k % 2 ? plasticRed : plastic, -w / 2 + 0.3 + k * 0.6, 0.14 + y * 0.3, 0); }
        break;
      }
      // One grape box turned upside down: a seat at the end of a row.
      case 'crate': add(g, B(w, 0.42, d), plastic, 0, 0.21, 0); break;
      case 'cart': {
        const inner = new THREE.Group(); inner.rotation.y = face; g.add(inner);
        add(inner, B(item.w, 0.08, item.d), wood, 0, 0.6, 0); add(inner, B(item.w, 0.4, 0.06), wood, 0, 0.82, item.d / 2); add(inner, B(item.w, 0.4, 0.06), wood, 0, 0.82, -item.d / 2);
        for (const a of [-1, 1]) { const wh = add(inner, C(0.4, 0.4, 0.08, 16), darkWood, a * item.w / 2, 0.4, 0); wh.rotation.z = Math.PI / 2; }
        for (let k = 0; k < 4; k++) add(inner, B(0.55, 0.3, 0.38), plastic, (k % 2 - 0.5) * 0.6, 0.8, -0.6 + Math.floor(k / 2) * 0.8);
        break;
      }
      case 'barrels': {
        // Barrels lying on racks, two high.
        const along = w > d; const n = Math.floor((along ? w : d) / 1.0);
        add(g, B(w, 0.18, d), darkWood, 0, 0.09);
        for (let k = 0; k < n; k++) for (let y = 0; y < 2; y++) {
          const off = -((along ? w : d) / 2) + 0.5 + k * 1.0;
          const bx = along ? off : 0, bz = along ? 0 : off;
          const bg = barrel(g, bx, 0.62 + y * 0.84, bz, true, 0.4, 1.0);
          if (!along) bg.rotation.set(0, 0, Math.PI / 2);
        }
        break;
      }
      case 'barrel': barrel(g, 0, 0.48, 0, false); break;
      case 'tonel': {
        barrel(g, 0, 0.48, 0, false);
        // The book of the winery, open on the barrel.
        const book = new THREE.Group(); book.position.set(0, 0.97, 0); g.add(book);
        for (const s of [-1, 1]) { const page = add(book, B(0.26, 0.03, 0.36), std('#f2e8d0', 0.9), s * 0.13, 0.02, 0); page.rotation.z = -s * 0.08; page.castShadow = false; }
        add(book, B(0.56, 0.02, 0.4), std('#5a2a1a', 0.7), 0, 0, 0).castShadow = false;
        break;
      }
      case 'tasting': {
        add(g, B(w, 0.06, d), darkWood, 0, 0.9); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, B(0.08, 0.88, 0.08), darkWood, a * (w / 2 - 0.1), 0.44, b * (d / 2 - 0.1));
        add(g, B(w - 0.2, 0.01, d - 0.3), cloth, 0, 0.935, 0).castShadow = false;
        for (let k = 0; k < 7; k++) { const gx = -w / 2 + 0.35 + k * 0.42; add(g, C(0.035, 0.03, 0.12, 10), glass, gx, 1.0, 0.1).castShadow = false; add(g, C(0.03, 0.025, 0.04, 10), wine, gx, 0.96, 0.1).castShadow = false; }
        for (let k = 0; k < 3; k++) add(g, C(0.04, 0.04, 0.3, 10), std('#1a2a1a', 0.2), -0.6 + k * 0.6, 1.08, -0.3);
        break;
      }
      case 'shelf': add(g, B(w, 2.2, d), darkWood, 0, 1.1); for (let y = 0; y < 4; y++) for (let k = 0; k < 6; k++) { const bt = add(g, C(0.04, 0.04, 0.3, 8), std('#1a2a1a', 0.2), w / 2 - 0.15, 0.4 + y * 0.5, -d / 2 + 0.3 + k * 0.5); bt.rotation.z = Math.PI / 2; bt.castShadow = false; } break;
      case 'spittoon': add(g, C(0.22, 0.18, 0.6, 14), metal, 0, 0.3); break;
      case 'desk': add(g, B(w, 0.05, d), darkWood, 0, 0.74); add(g, B(0.5, 0.7, d - 0.1), darkWood, -w / 2 + 0.3, 0.36, 0); add(g, B(0.04, 0.7, d - 0.1), darkWood, w / 2 - 0.05, 0.36, 0);
        add(g, B(0.3, 0.02, 0.42), std('#f2ecdc', 0.9), 0.15, 0.775, 0.05).castShadow = false; add(g, C(0.008, 0.008, 0.14, 6), dark, 0.42, 0.78, 0.05).rotation.z = Math.PI / 2;
        add(g, C(0.1, 0.12, 0.04, 12), metal, -0.6, 0.78, -0.2); add(g, C(0.015, 0.015, 0.4, 6), metal, -0.6, 0.98, -0.2); add(g, new THREE.ConeGeometry(0.12, 0.14, 12, 1, true), std('#2a5a3a', 0.6, 0, { side: THREE.DoubleSide }), -0.6, 1.2, -0.2); break;
      case 'chair': { const inner = new THREE.Group(); inner.rotation.y = face; g.add(inner); add(inner, B(0.46, 0.05, 0.46), darkWood, 0, 0.44); add(inner, B(0.46, 0.5, 0.05), darkWood, 0, 0.72, -0.21); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(inner, B(0.04, 0.44, 0.04), darkWood, a * 0.2, 0.22, b * 0.2); break; }
      case 'archive': add(g, B(w, 2.0, d), darkWood, 0, 1.0); for (let y = 0; y < 4; y++) for (let k = 0; k < 8; k++) add(g, B(0.06, 0.34, 0.3), k % 3 ? std('#5a2a1a', 0.8) : std('#2a3a5a', 0.8), w / 2 - 0.05, 0.28 + y * 0.48, -d / 2 + 0.3 + k * 0.38).castShadow = false; break;
      case 'press': {
        // Remedios: a basket of staves on a stone base, the iron screw and the lever.
        add(g, C(w / 2, w / 2 + 0.05, 0.4, 20), stone, 0, 0.2);
        const n = 18; for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; const st = add(g, B(0.12, 1.1, 0.06), oak, Math.sin(a) * 0.82, 0.95, Math.cos(a) * 0.82); st.rotation.y = a; }
        for (const y of [0.6, 1.3]) add(g, new THREE.TorusGeometry(0.86, 0.035, 6, 24), hoop, 0, y, 0).rotation.x = Math.PI / 2;
        add(g, C(0.75, 0.75, 0.08, 20), std('#4a1020', 0.4), 0, 1.4, 0).castShadow = false;
        for (const a of [-1, 1]) add(g, B(0.2, 3.0, 0.2), darkWood, a * 1.05, 1.5, 0);
        add(g, B(2.4, 0.25, 0.3), darkWood, 0, 2.95, 0);
        add(g, C(0.08, 0.08, 1.6, 10), metal, 0, 2.15, 0);
        const wheel = new THREE.Group(); wheel.position.set(0, 1.6, 0); g.add(wheel); anim.wheel = wheel;
        add(wheel, C(0.12, 0.12, 0.2, 10), metal, 0, 0, 0); { const lever = add(wheel, C(0.03, 0.03, 1.8, 8), metal, 0, 0, 0); lever.rotation.z = Math.PI / 2; }
        break;
      }
      case 'vat': add(g, barrelGeo(w / 2 * 0.9, 2.2), oak, 0, 1.1); for (const y of [0.3, 1.1, 1.9]) add(g, C(w / 2 * 0.93, w / 2 * 0.93, 0.06, 18), hoop, 0, y).castShadow = false; break;
      case 'roofpost': case 'kpost': add(g, B(w, item.type === 'kpost' ? 3.45 : 4.75, d), darkWood, 0, item.type === 'kpost' ? 1.72 : 2.37); break;
      case 'ppost': add(g, C(0.09, 0.1, 2.95, 8), darkWood, 0, 1.47); break;
      case 'stonetub': {
        // An open tub: four stone walls round a stained floor, empty since 2019.
        const t = 0.18, h = 0.75;
        add(g, B(w, h, t), stone, 0, h / 2, -d / 2 + t / 2); add(g, B(w, h, t), stone, 0, h / 2, d / 2 - t / 2);
        add(g, B(t, h, d - 2 * t), stone, -w / 2 + t / 2, h / 2, 0); add(g, B(t, h, d - 2 * t), stone, w / 2 - t / 2, h / 2, 0);
        add(g, B(w - 2 * t, 0.1, d - 2 * t), std('#5a2a3a', 0.9), 0, 0.05, 0).castShadow = false;
        break;
      }
      case 'smalltub': add(g, C(w / 2, w / 2 - 0.05, 0.5, 16), oak, 0, 0.25); add(g, C(w / 2 - 0.05, w / 2 - 0.05, 0.02, 16), std('#3a0a1a', 0.3), 0, 0.46).castShadow = false; break;
      case 'scale': add(g, B(w, 0.16, d), metal, 0, 0.08); add(g, B(w - 0.2, 0.01, d - 0.2), std('#4a4a48', 0.4, 0.6), 0, 0.165).castShadow = false;
        for (let k = 0; k < 3; k++) add(g, B(0.56, 0.28, 0.38), plastic, -0.6 + k * 0.6, 0.31, -0.3); break;
      case 'scaledesk': {
        add(g, B(w, 0.05, d), darkWood, 0, 0.78); add(g, B(w - 0.1, 0.74, 0.05), darkWood, 0, 0.38, -d / 2 + 0.1); add(g, B(w - 0.1, 0.74, 0.05), darkWood, 0, 0.38, d / 2 - 0.1);
        add(g, B(0.32, 0.3, 0.2), dark, 0, 0.95, -0.4); add(g, B(0.26, 0.12, 0.02), std('#0a1a10', 0.3, 0, { emissive: '#40e080', emissiveIntensity: 0.8 }), 0, 1.0, -0.29).castShadow = false;
        add(g, B(0.3, 0.04, 0.42), std('#1a1a1a', 0.7), 0, 0.82, 0.2).castShadow = false;
        break;
      }
      case 'marble': add(g, B(w, 0.06, d), marble, 0, 0.9); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, B(0.1, 0.87, 0.1), darkWood, a * (w / 2 - 0.12), 0.44, b * (d / 2 - 0.12));
        for (let k = 0; k < 6; k++) add(g, new THREE.SphereGeometry(0.06, 8, 6), std(k % 2 ? '#c8a050' : '#e0c890', 0.8), -1.1 + k * 0.3, 0.96, 0.15).castShadow = false;
        add(g, B(0.5, 0.03, 0.32), wood, 0.9, 0.945, -0.1).castShadow = false; break;
      case 'stoves': {
        add(g, B(w, 0.9, d), stone, 0, 0.45);
        for (const k of [-1.2, 0, 1.2]) { add(g, C(0.3, 0.26, 0.42, 16), metal, k, 1.12, 0); add(g, C(0.26, 0.26, 0.03, 12), ember, k, 0.91, 0.35).castShadow = false; }
        add(g, C(0.1, 0.12, 1.4, 8), dark, w / 2 - 0.3, 1.6, -0.3);
        break;
      }
      case 'woodpile': for (let y = 0; y < 3; y++) for (let k = 0; k < 6; k++) { const l = add(g, C(0.08, 0.08, w, 8), trunkMat, 0, 0.1 + y * 0.17 + 0.08, -d / 2 + 0.17 + k * 0.33); l.rotation.z = Math.PI / 2; } break;
      case 'longtable': {
        add(g, B(w, 0.06, d), wood, 0, 0.79); // a farm table, a little high: knees fit under it
        for (let k = -3; k <= 3; k++) for (const b of [-1, 1]) add(g, B(0.08, 0.77, 0.08), wood, k * (w / 6.6), 0.385, b * (d / 2 - 0.1));
        add(g, B(w - 0.2, 0.01, d - 0.2), cloth, 0, 0.825, 0).castShadow = false;
        for (let k = 0; k < 18; k++) { const px = -w / 2 + 0.6 + k * (w - 1.2) / 17; for (const s of [-1, 1]) { add(g, C(0.13, 0.11, 0.02, 14), white, px, 0.84, s * 0.36).castShadow = false; add(g, C(0.03, 0.025, 0.12, 8), glass, px + 0.2, 0.89, s * 0.2).castShadow = false; } }
        for (let k = 0; k < 7; k++) { const px = -w / 2 + 1.5 + k * (w - 3) / 6; add(g, C(0.04, 0.045, 0.32, 10), std('#1a2a1a', 0.2), px, 0.99, 0); add(g, C(0.2, 0.16, 0.12, 14), std('#c86a2a', 0.8), px + 0.5, 0.89, 0); }
        break;
      }
      case 'bench': add(g, B(w, 0.06, d), wood, 0, 0.42); for (let k = -3; k <= 3; k++) add(g, B(0.06, 0.4, d - 0.06), wood, k * (w / 6.6), 0.2, 0); break;
      case 'tractor': {
        // La Pepa (1974) and the green one: a bonnet, a seat, big back wheels.
        const body = std(item.color ?? '#b8261e', item.old ? 0.6 : 0.35, item.old ? 0.25 : 0.5);
        add(g, B(0.8, 0.7, 1.7), body, 0, 1.05, 0.6); add(g, B(1.0, 0.25, 1.2), body, 0, 0.85, -0.7);
        add(g, B(0.5, 0.08, 0.45), dark, 0, 1.35, -0.75); add(g, B(0.5, 0.45, 0.06), dark, 0, 1.6, -1.0);
        add(g, C(0.05, 0.05, 0.9, 8), dark, 0.25, 1.75, 1.1); add(g, C(0.03, 0.03, 0.5, 8), dark, 0, 1.55, -0.3).rotation.x = -0.6;
        for (const a of [-1, 1]) { const back = add(g, C(0.72, 0.72, 0.36, 18), dark, a * 0.82, 0.72, -0.8); back.rotation.z = Math.PI / 2; const front = add(g, C(0.38, 0.38, 0.22, 14), dark, a * 0.55, 0.38, 1.15); front.rotation.z = Math.PI / 2; }
        if (item.old) add(g, B(0.4, 0.12, 0.02), std('#f2e2c0', 0.8), 0, 1.15, 1.46).castShadow = false;
        break;
      }
      case 'trailer': add(g, B(w, 0.1, d), wood, 0, 0.75); for (const s of [-1, 1]) { add(g, B(w, 0.5, 0.06), wood, 0, 1.05, s * d / 2); add(g, B(0.06, 0.5, d), wood, s * w / 2, 1.05, 0); const wh = add(g, C(0.4, 0.4, 0.2, 14), dark, s * (w / 2 - 0.1), 0.4, 0); wh.rotation.z = Math.PI / 2; }
        for (let k = 0; k < 6; k++) add(g, new THREE.SphereGeometry(0.28, 8, 6), grapeMat, (k % 2 - 0.5) * 0.8, 0.95, -d / 2 + 0.4 + Math.floor(k / 2) * 0.8).castShadow = false; break;
      case 'cabin': add(g, B(w, 2.5, d), plaster, 0, 1.25); { const r = add(g, B(w + 0.4, 0.1, d + 0.5), tin, 0, 2.6, 0); r.rotation.x = 0.06; } add(g, B(0.9, 1.9, 0.04), wood, 0.6, 0.95, d / 2 + 0.01).castShadow = false; add(g, B(0.7, 0.6, 0.04), std('#2a3a40', 0.1), -1.0, 1.5, d / 2 + 0.01).castShadow = false; break;
      case 'stone': { const r = add(g, new THREE.DodecahedronGeometry(0.6, 0), rockMat, 0, 0.18, 0); r.scale.set(w / 1.2, 0.55, d / 1.2); break; }
      case 'washline': for (const a of [-1, 1]) add(g, C(0.03, 0.03, 1.9, 6), metal, a * w / 2, 0.95, 0); add(g, C(0.006, 0.006, w, 4), white, 0, 1.85, 0).rotation.z = Math.PI / 2; for (let k = 0; k < 4; k++) add(g, B(0.45, 0.6, 0.01), std(['#c84a2a', '#2a5a8a', '#e8e0d0', '#5a8a3a'][k], 0.95, 0, { side: THREE.DoubleSide }), -1.4 + k * 0.9, 1.55, 0).castShadow = false; break;
      case 'abuela': {
        // The Abuela: a twisted trunk as thick as a man, few leaves, black grapes.
        const twist = new THREE.Group(); g.add(twist);
        for (let k = 0; k < 5; k++) { const seg = add(twist, C(0.2 - k * 0.02, 0.26 - k * 0.02, 0.32, 9), trunkMat, Math.sin(k * 1.4) * 0.12, 0.16 + k * 0.3, Math.cos(k * 1.1) * 0.1); seg.rotation.z = Math.sin(k * 2.1) * 0.35; seg.rotation.x = Math.cos(k * 1.7) * 0.25; }
        for (let k = 0; k < 4; k++) { const a = k / 4 * Math.PI * 2 + 0.4; const arm = add(twist, C(0.06, 0.09, 0.8, 7), trunkMat, Math.sin(a) * 0.35, 1.55, Math.cos(a) * 0.35); arm.rotation.set(Math.cos(a) * 0.9, 0, -Math.sin(a) * 0.9); }
        for (let k = 0; k < 6; k++) { const c = add(twist, new THREE.SphereGeometry(0.42, 8, 6), leafMat, Math.sin(k) * 0.55, 1.8 + (k % 2) * 0.15, Math.cos(k) * 0.55); c.scale.y = 0.5; }
        for (let k = 0; k < 6; k++) add(twist, new THREE.ConeGeometry(0.1, 0.24, 7), grapeMat, Math.sin(k * 1.3) * 0.5, 1.45, Math.cos(k * 1.3) * 0.5).rotation.x = Math.PI;
        break;
      }
      case 'goblet': {
        add(g, C(0.09, 0.13, 0.7, 7), trunkMat, 0, 0.35, 0);
        const c = add(g, new THREE.SphereGeometry(0.42, 8, 6), leafMat, 0, 0.9, 0); c.scale.set(1, 0.6, 1);
        for (let k = 0; k < 3; k++) add(g, new THREE.ConeGeometry(0.08, 0.2, 7), grapeMat, Math.sin(k * 2.1) * 0.3, 0.62, Math.cos(k * 2.1) * 0.3).rotation.x = Math.PI;
        break;
      }
      case 'sheep': {
        const inner = new THREE.Group(); inner.rotation.y = face + rnd() * 0.6; g.add(inner);
        const body = add(inner, new THREE.SphereGeometry(0.36, 12, 9), wool, 0, 0.55, 0); body.scale.set(0.95, 0.85, 1.4);
        add(inner, new THREE.SphereGeometry(0.15, 10, 8), woolDark, 0, 0.7, 0.55).scale.set(0.8, 0.9, 1.2);
        for (const [a, b] of [[-0.16, 0.3], [0.16, 0.3], [-0.16, -0.3], [0.16, -0.3]]) add(inner, C(0.04, 0.035, 0.36, 6), woolDark, a, 0.18, b);
        break;
      }
      case 'camerapole': add(g, C(0.05, 0.06, 4, 8), metal, 0, 2); add(g, B(0.3, 0.2, 0.4), white, 0, 3.9, 0.1); add(g, C(0.06, 0.06, 0.1, 10), dark, 0, 3.9, 0.33).rotation.x = Math.PI / 2; break;
      default: add(g, B(w, 0.8, d), dark, 0, 0.4);
    }
  }
  // A few clumps of dry grass and stones along the edges (decoration only, away from paths).
  const tufts = new THREE.InstancedMesh(new THREE.ConeGeometry(0.22, 0.34, 5), std('#a89a5a', 1), opts.low ? 120 : 320);
  {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const busy = (x: number, z: number) => (FURNITURE as { x: number; z: number; w: number; d: number }[]).some(it => Math.abs(it.x - x) < it.w / 2 + 1.2 && Math.abs(it.z - z) < it.d / 2 + 1.2)
      || (x > -46 && x < 46 && z > -76 && z < -9) || (x > -36 && x < 50 && z > -2 && z < 54 && !(x > 12 && z > 38 && x < 30)) || insideRect(OLD_VINES, x, z) || insideRect(HILL, x, z) && z > -58 || Math.abs(x) < 4
      || SCENES.some(sc => Math.hypot(sc.spot.x - x, sc.spot.z - z) < 2.5) || x < -49;
    const r2 = random(42);
    let i = 0, guard = 0;
    while (i < tufts.count && guard++ < 20000) {
      const x = -58 + r2() * 114, z = -78 + r2() * 136;
      if (busy(x, z)) continue;
      p.set(x, 0.1, z); q.setFromEuler(new THREE.Euler(0, r2() * 6, 0)); const k = 0.6 + r2() * 1.2; s.set(k, k, k);
      tufts.setMatrixAt(i++, m.compose(p, q, s));
    }
    tufts.count = i;
    tufts.receiveShadow = true;
    world.add(tufts); keep.push(tufts);
  }

  // ------------------------------------------------------------ lights
  // Warm bulbs inside the winery and the press house, the fire of the kitchen.
  const lamps: { light: THREE.PointLight; base: number }[] = [];
  const lampSpots: [number, number, number, string, number, number][] = [
    [-18, 4.2, 8, '#ffd8a0', 9, 14], [-18, 4.2, 19, '#ffd8a0', 9, 14], [-29, 2.9, 8, '#ffe0b0', 6, 9], [-29, 2.9, 20, '#ffe0b0', 6, 9],
    [1.5, 4.2, 7, '#ffd8a0', 8, 14], [29, 2.2, 34, '#ff8a3a', 7, 10],
  ];
  for (const [x, y, z, color, intensity, range] of lampSpots) {
    if (opts.low && intensity < 7) continue;
    const l = new THREE.PointLight(color, intensity, range, 1.6);
    l.position.set(x, y, z); world.add(l); lamps.push({ light: l, base: intensity });
    add(statics, new THREE.SphereGeometry(0.12, 10, 8), lampMat, x, y + 0.2, z).castShadow = false;
  }
  const flameMat = new THREE.MeshBasicMaterial({ color: '#ffb040', transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false });
  for (const k of [-1.2, 0, 1.2]) for (let j = 0; j < 2; j++) {
    const fl = new THREE.Mesh(new THREE.ConeGeometry(0.1 + j * 0.03, 0.28 - j * 0.06, 7, 1, true), flameMat);
    fl.position.set(29 + k + (j ? 0.06 : -0.06), 0.86, 34.8 + 0.42); world.add(fl); anim.flames.push(fl);
  }

  if (real) fitSurfaces(world);
  batchStatic(statics, keep);

  // ------------------------------------------------------------ people
  const npcs: Npc[] = [];
  // Realistic bodies sit a little lower than the simple ones: lift them so their shoes stay on the floor
  // and they sit on the bench, not in it (checked vertex by vertex in the browser).
  const seatLift = (seat?: boolean) => (real && seat ? 0.06 : 0);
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
    const look = talk ? CROWD_LOOKS[i] : { ...PICKERS[i % PICKERS.length], seed: 500 + i * 7 };
    const person = makePerson(look, c.pose, { seat: any.seat, mood: any.mood });
    person.root.position.set(c.x, (any.y ?? 0) + seatLift(any.seat), c.z); person.root.rotation.y = c.heading;
    world.add(person.root);
    npcs.push({ person, x: c.x, z: c.z, y: any.y ?? 0, heading: c.heading, baseMood: any.mood ?? 'neutral', seated: Boolean(any.seat), talk: talk ? String(i) : undefined, key: talk ? undefined : `vendimia-${i}`, body: look.body, seed: (talk ? 300 : 500) + i });
  });
  crowd(CROWD, true);
  crowd(FILLERS, false);
  const movers: Mover[] = [];
  WALKERS.forEach((walker, i) => {
    const person = makePerson(walker.look as Look, 'stand', {});
    if ((walker as Walker & { carry?: boolean }).carry) {
      // A full box of grapes held in front of the chest.
      const boxG = new THREE.Group(); boxG.position.set(0, 1.0, 0.34); person.root.add(boxG);
      add(boxG, B(0.5, 0.26, 0.34), plastic).castShadow = false;
      for (let k = 0; k < 4; k++) add(boxG, new THREE.SphereGeometry(0.09, 7, 5), grapeMat, -0.15 + (k % 2) * 0.3, 0.14, -0.07 + Math.floor(k / 2) * 0.14).castShadow = false;
    }
    world.add(person.root);
    movers.push({ walker, person, offset: i * 13.7, x: walker.path[0][0], z: walker.path[0][1], body: (walker.look as Look).body, seed: 900 + i * 3, key: `paseo-${i}` });
  });

  const spots = SCENES.map(s => { const spot = buildSpot(s.id, s.spot.x, s.spot.z); world.add(spot.group); return spot; });

  // ------------------------------------------------------------ the sky
  const sky = new THREE.Group(); sky.name = 'cielo'; scene.add(sky);
  const dome = skyDome(); sky.add(dome.dome);
  const hills = mountains(opts.low); sky.add(hills);
  // The cloud deck: fair-weather clouds in the morning; the storm front
  // builds over the sierra in the afternoon and covers the sky at eight.
  const clouds: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; storm: boolean; a: number; r: number; y: number }[] = [];
  const cr = random(2024);
  const cloudN = opts.low ? 14 : 26;
  for (let i = 0; i < cloudN; i++) {
    const storm = i % 2 === 1;
    const mat = new THREE.MeshBasicMaterial({ map: cloudTexture(100 + i), transparent: true, depthWrite: false, fog: false, color: '#ffffff', opacity: 0 });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(storm ? 220 : 140, storm ? 90 : 55), mat);
    const a = storm ? Math.PI + (cr() - 0.5) * 1.6 : cr() * Math.PI * 2;
    const r = storm ? 180 + cr() * 80 : 200 + cr() * 120;
    const y = storm ? 70 + cr() * 50 : 90 + cr() * 60;
    mesh.position.set(Math.sin(a) * r, y, Math.cos(a) * r);
    mesh.lookAt(0, y * 0.4, 0);
    mesh.renderOrder = -2; mesh.frustumCulled = false;
    sky.add(mesh);
    clouds.push({ mesh, mat, storm, a, r, y });
  }
  // A low ceiling of storm cloud straight above, for phase 2.
  const ceilingMat = new THREE.MeshBasicMaterial({ color: '#2a2c30', transparent: true, opacity: 0, depthWrite: false, fog: false, side: THREE.DoubleSide });
  const ceiling = new THREE.Mesh(new THREE.CircleGeometry(400, 32), ceilingMat); ceiling.rotation.x = Math.PI / 2; ceiling.position.y = 120; ceiling.renderOrder = -2; sky.add(ceiling);
  // Rain: streaks that fall around the camera once the storm breaks.
  const RAIN = opts.low ? 900 : 2600;
  const rainPos = new Float32Array(RAIN * 6);
  const rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainMat = new THREE.LineBasicMaterial({ color: '#aab4c0', transparent: true, opacity: 0, depthWrite: false });
  const rain = new THREE.LineSegments(rainGeo, rainMat); rain.frustumCulled = false; world.add(rain);
  const drops = Array.from({ length: RAIN }, () => ({ x: (rnd() - 0.5) * 50, y: rnd() * 22, z: (rnd() - 0.5) * 50, v: 16 + rnd() * 8 }));
  const flash = new THREE.DirectionalLight('#dfe8ff', 0); flash.position.set(-40, 120, -80); scene.add(flash);
  let thunderFn: (k: number) => void = () => {};
  let flashAt = -10, flashK = 0, nextFlash = 20;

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
    const s = Math.min(1, k);
    (dome.material.uniforms.uStorm as { value: number }).value = k > 1 ? 1 : s * 0.85;
    for (const c of clouds) {
      if (c.storm) { c.mat.opacity = Math.min(0.95, Math.max(0, (k - 0.25) * 1.3)); c.mat.color.set(k > 0.6 ? '#4a4c52' : '#a8acb4'); }
      else { c.mat.opacity = 0.7 * (1 - Math.min(1, k * 0.8)); c.mat.color.set('#ffffff'); }
    }
    ceilingMat.opacity = k > 1 ? 0.92 : Math.max(0, (k - 0.75) * 1.6);
    rainMat.opacity = k > 1 ? 0.55 : 0;
    if (scene.fog) { const fog = scene.fog as THREE.Fog; fog.color.set(k > 1 ? '#3a3e44' : s > 0.6 ? '#7a7e84' : '#b8c8d8'); fog.far = k > 1 ? 120 : 420 - s * 160; }
    for (const l of lamps) l.light.intensity = l.base * (0.6 + Math.min(1, k) * 0.5);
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
  let farTick = 0;
  function animate(t: number, dt: number, px: number, pz: number, camera: THREE.Camera) {
    clockNow = t;
    // The sky travels with the camera (it is infinitely far away); the clouds drift.
    sky.position.copy(camera.position);
    for (const c of clouds) { c.a += dt * (c.storm ? 0.002 : 0.004); c.mesh.position.set(Math.sin(c.a) * c.r, c.y, Math.cos(c.a) * c.r); c.mesh.lookAt(0, c.y * 0.4, 0); }
    for (const spot of spots) {
      spot.gem.position.y = 2.3 + Math.sin(t * 2 + spot.group.position.x) * 0.12;
      spot.gem.rotation.y += dt * 1.5;
      spot.ring.scale.setScalar(1 + Math.sin(t * 3) * 0.03);
    }
    for (let i = 0; i < anim.flames.length; i++) { const fl = anim.flames[i]; fl.scale.set(1, 0.75 + Math.sin(t * (9 + i * 2.3) + i) * 0.25, 1); }
    if (anim.wheel) anim.wheel.rotation.y = Math.sin(t * 0.4) * 0.6;
    // Rain around the camera, and lightning: rare and far in the afternoon, close at eight.
    if (k > 1) {
      const cx = camera.position.x, cz = camera.position.z;
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        d.y -= d.v * dt;
        if (d.y < 0) { d.y = 18 + rnd() * 6; d.x = cx + (rnd() - 0.5) * 50; d.z = cz + (rnd() - 0.5) * 50; }
        rainPos.set([d.x, d.y, d.z, d.x + 0.05, d.y + 0.5, d.z + 0.02], i * 6);
      }
      rainGeo.attributes.position.needsUpdate = true;
    }
    if (k > 0.7 && t > nextFlash) {
      flashAt = t; flashK = k > 1 ? 0.6 + rnd() * 0.4 : 0.25 + rnd() * 0.2;
      nextFlash = t + (k > 1 ? 7 + rnd() * 9 : 25 + rnd() * 25);
      thunderFn(flashK);
    }
    const fa = t - flashAt;
    const f = fa < 0.5 ? flashK * (fa < 0.08 ? 1 : fa < 0.16 ? 0.3 : fa < 0.24 ? 0.8 : Math.max(0, 1 - (fa - 0.24) * 4)) : 0;
    (dome.material.uniforms.uFlash as { value: number }).value = f * 0.6;
    flash.intensity = f * 2.2;
    // People who walk.
    for (const m of movers) {
      const at = walkerAt(m.walker, t + m.offset);
      m.x = at.x; m.z = at.z; m.moving = at.moving; m.heading = at.heading;
      m.person.root.position.set(at.x, 0.02, at.z); // the stride dips a heel a little: keep both shoes on the ground
      m.person.root.rotation.y = at.heading;
      animatePerson(m.person, dt, at.moving ? m.walker.speed : 0, false);
    }
    farTick++;
    for (const npc of npcs) {
      const d = Math.max(Math.abs(npc.x - px), Math.abs(npc.z - pz));
      npc.person.root.visible = d < far;
      // Far people still get a pose now and then: a real body loaded late must not keep its bind pose.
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
      const pool = [...npcs.filter(n => !n.main), ...movers].filter(n => { const dd = Math.hypot(n.x - px, n.z - pz); return dd > 1.5 && dd < 11; });
      if (pool.length && bubbles.length < 2) {
        const npc = pool[Math.floor(Math.random() * pool.length)];
        if (!bubbles.some(b => b.npc === npc)) say(npc, CHATTER[Math.floor(Math.random() * CHATTER.length)]);
      }
    }
  }

  return { npcs, movers, spots, animate, setSceneMood, setSky, bodies, say, onThunder: (fn) => { thunderFn = fn; } };
}
