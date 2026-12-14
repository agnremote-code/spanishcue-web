// Refugio de montaña · Refugio Cumbre Blanca in three.js: the snow, the stone
// house with its gable roof under a white blanket, the terrace and its
// railing, the boot room, the dining hall with the iron stove, the window
// table, the long table and the radio corner, the two bunk rooms, the kitchen
// without gas, the drying room, the little chapel in the pantry, the
// woodshed, the generator, the weather station, the viewpoint on the rock,
// the poles of the trail, the road with the bus and the five cars, the
// snowy Andes all round and a sky that goes from the blue of dusk to a night
// of stars and snow and then to dawn, when the snowcat arrives. Everything
// solid is drawn from layout.mjs, so what you see is what you bump into. In
// realistic mode stone, wood and the road are photographic surfaces
// (app/mundo-real) and the people get real bodies (enableRealPeople, called by
// World3D before this runs).
import * as THREE from 'three';
import { batchStatic, canvas, random } from '../noche-abierta/build3d';
import { addBlobShadow, animatePerson, createPerson, setMood, setPose, type Look, type Person } from '../noche-abierta/people3d';
import { fitSurfaces, surface } from '../mundo-real/real3d';
import {
  CARRETERA, CHATTER, CROWD, DOORS, FILLERS, FURNITURE, HOUSE, LENERA, MIRADOR, PISTA, SCENES, TERRAZA, WALKERS, WALLS, footprint, walkerAt, type Walker,
} from './layout.mjs';

export type Npc = { person: Person; scene?: string; main?: boolean; x: number; z: number; y: number; heading: number; baseMood: string; seated?: boolean; talk?: string; key?: string; body?: string; seed: number; angryUntil?: number; kids?: number };
export type Mover = { walker: Walker; person: Person; offset: number; x: number; z: number; moving?: boolean; body?: string; seed: number; key: string; angryUntil?: number; heading?: number };
export type Spot = { id: string; group: THREE.Group; ring: THREE.Mesh; gem: THREE.Mesh; material: THREE.MeshBasicMaterial };
export type Body = { x: number; z: number; radius?: number; who: Npc | Mover };
export type Refugio = {
  npcs: Npc[];
  movers: Mover[];
  spots: Spot[];
  animate: (t: number, dt: number, px: number, pz: number, camera: THREE.Camera) => void;
  setSceneMood: (id: string | null, mood: string | null) => void;
  /** The sky follows the night: 0 the blue dusk after the avalanche, 1 the dark of the night, 2 the dawn and the snowcat. */
  setSky: (phase: number) => void;
  /** Snow falls from seven in the evening until six in the morning. */
  setSnow: (on: boolean) => void;
  bodies: () => Body[];
  say: (who: Npc | Mover, text: string, seconds?: number, yell?: boolean) => void;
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
// A soft round flake (or star) for the points.
function dotTexture() {
  const t = canvas(64, 64, ctx => {
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.4, 'rgba(255,255,255,0.7)'); g.addColorStop(1, 'rgba(255,255,255,0)');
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
// The seventeen who talk, in the order of CROWD and invitados.mjs, dressed
// for a night at 3150 metres (coats, fleeces, woolly hats, scarves).
const CROWD_LOOKS: Look[] = [
  Lk('#d8a882', 'adult', 'm', 'short', '#3a2a1a', 'coat', '#2a4a6a', 'pants', '#2a2a30', ['hat', 'scarf'], 301), // Nicanor
  Lk('#f0d6c0', 'young', 'f', 'ponytail', '#c89050', 'jacket', '#d84a2a', 'pants', '#24304a', [], 302), // Abril
  Lk('#c99468', 'adult', 'm', 'short', '#120d0b', 'sweater', '#6a4a2a', 'pants', '#2a2a2a', ['beard'], 303), // Lisandro
  Lk('#e2b896', 'adult', 'f', 'curly', '#3a2416', 'sweater', '#3a7a5a', 'jeans', '#24304a', ['glasses'], 304), // Pilar
  Lk('#a8724e', 'elderly', 'm', 'bald', '#c8c8c8', 'sweater', '#8a3a3a', 'pants', '#3a3028', ['mustache'], 305), // Gaspar
  Lk('#8d5a3c', 'adult', 'f', 'bun', '#120d0b', 'apron', '#f4f0ea', 'pants', '#2a2a30', [], 306), // Yolanda
  Lk('#e8c0a0', 'young', 'm', 'curly', '#6a3a1a', 'hoodie', '#4a4a5a', 'jeans', '#24304a', [], 307), // Ulises
  Lk('#dcae88', 'elderly', 'f', 'bob', '#e8e8e8', 'sweater', '#7a5a8a', 'skirt', '#2a2a30', ['glasses'], 308), // Carmela
  Lk('#b9825c', 'adult', 'm', 'short', '#2a1a12', 'jacket', '#3a5a3a', 'pants', '#2a2a2a', ['hat'], 309), // Tadeo
  Lk('#e2b896', 'old', 'f', 'bun', '#d8d8d8', 'coat', '#5a3a4a', 'skirt', '#2a2a2a', ['scarf'], 310), // Doña Amparo
  Lk('#c48f69', 'adult', 'm', 'short', '#5a5a5a', 'coat', '#3a3a3a', 'pants', '#2a2a30', ['glasses'], 311), // Félix
  Lk('#f0d0b4', 'young', 'f', 'long', '#2a1a12', 'coat', '#e8e0d0', 'jeans', '#24304a', ['hat'], 312), // Ximena
  Lk('#5a3a28', 'adult', 'm', 'buzz', '#120d0b', 'jacket', '#c8a030', 'pants', '#2a2a30', ['hat'], 313), // Baltasar
  Lk('#e8c0a0', 'adult', 'f', 'ponytail', '#6a2a18', 'jacket', '#2a6a8a', 'pants', '#2a2a30', ['hat'], 314), // Renata
  Lk('#d8a882', 'adult', 'm', 'curly', '#2a1a12', 'coat', '#7a2a2a', 'pants', '#2a2a30', ['scarf'], 315), // Ignacio
  Lk('#a8724e', 'adult', 'f', 'braids', '#120d0b', 'jacket', '#5a3a8a', 'pants', '#2a2a30', ['hat'], 316), // Mireya
  Lk('#3a2418', 'young', 'm', 'short', '#120d0b', 'hoodie', '#c84a2a', 'jeans', '#24304a', [], 317), // Iván
];
const TRAVELLERS: Look[] = [
  Lk('#c99468', 'adult', 'f', 'long', '#120d0b', 'sweater', '#d84a6a', 'jeans', '#24304a', ['scarf'], 501),
  Lk('#8d5a3c', 'adult', 'm', 'short', '#120d0b', 'jacket', '#3a5a8a', 'pants', '#2a2a30', ['hat'], 502),
  Lk('#e8c0a0', 'young', 'f', 'ponytail', '#6a2a18', 'hoodie', '#e0c040', 'jeans', '#24304a', [], 503),
  Lk('#a8724e', 'old', 'm', 'short', '#9a9a9a', 'coat', '#4a4a3a', 'pants', '#3a3028', ['hat', 'mustache'], 504),
  Lk('#5a3a28', 'young', 'm', 'buzz', '#120d0b', 'jacket', '#e86a2a', 'pants', '#2a2a2a', [], 505),
  Lk('#dcae88', 'adult', 'f', 'bun', '#3a2416', 'coat', '#5a8a6a', 'pants', '#2a2a30', ['scarf'], 506),
  Lk('#c48f69', 'adult', 'm', 'curly', '#2a1a12', 'sweater', '#f4f0ea', 'jeans', '#24304a', [], 507),
  Lk('#f0d6c0', 'old', 'f', 'bob', '#c8c8c8', 'sweater', '#8a3a3a', 'skirt', '#2a2a2a', ['glasses'], 508),
  Lk('#b9825c', 'child', 'f', 'ponytail', '#120d0b', 'coat', '#e04080', 'pants', '#2a2a30', ['hat'], 509),
  Lk('#e2b896', 'elderly', 'm', 'cap', '#e8e8e8', 'coat', '#4a5a6a', 'pants', '#2a2a2a', ['beard'], 510),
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
// The dome: the deep blue of dusk with the last orange in the west, the
// navy black of the night, and the pink and gold of dawn in the east (+x).
function skyDome() {
  const geo = new THREE.SphereGeometry(SKY_R * 1.02, 48, 24);
  const material = new THREE.ShaderMaterial({
    uniforms: { uPhase: { value: 0 } },
    vertexShader: 'varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      varying vec3 vDir; uniform float uPhase;
      void main() {
        float h = clamp(vDir.y, -0.1, 1.0);
        float dusk = clamp(1.0 - uPhase, 0.0, 1.0);
        float dawn = clamp(uPhase - 1.0, 0.0, 1.0);
        vec3 zenithNight = vec3(0.012, 0.018, 0.045), horizonNight = vec3(0.05, 0.07, 0.13);
        vec3 zenithDusk = vec3(0.06, 0.10, 0.26), horizonDusk = vec3(0.30, 0.34, 0.52);
        vec3 zenithDawn = vec3(0.22, 0.36, 0.62), horizonDawn = vec3(0.86, 0.66, 0.62);
        vec3 zenith = mix(mix(zenithNight, zenithDusk, dusk), zenithDawn, dawn);
        vec3 horizon = mix(mix(horizonNight, horizonDusk, dusk), horizonDawn, dawn);
        vec3 col = mix(horizon, zenith, pow(max(h, 0.0), 0.5));
        float west = max(0.0, -vDir.x) * exp(-max(h, 0.0) * 6.0);
        col += west * vec3(0.55, 0.22, 0.06) * dusk * dusk;
        float east = max(0.0, vDir.x) * exp(-max(h, 0.0) * 5.0);
        col += east * vec3(0.75, 0.42, 0.18) * dawn;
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
// The Andes all round: dark rock with white snow caps, the Cerro del Cóndor
// big and white beyond the viewpoint (south-west).
function mountains(low: boolean) {
  const group = new THREE.Group();
  const rock = new THREE.MeshBasicMaterial({ color: '#3a4250', fog: false });
  const rockFar = new THREE.MeshBasicMaterial({ color: '#4a5464', fog: false });
  const snowCap = new THREE.MeshBasicMaterial({ color: '#c8d0dc', fog: false });
  const rnd = random(1958);
  const n = low ? 18 : 30;
  const peaks: THREE.MeshBasicMaterial[] = [rock, rockFar, snowCap];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rnd() * 0.1;
    const r = 240 + rnd() * 90;
    const h = 80 + rnd() * 90;
    const w = 90 + rnd() * 70;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(w / 2, h, 6, 1), i % 2 ? rock : rockFar);
    cone.position.set(Math.sin(a) * r, h / 2 - 6, Math.cos(a) * r);
    cone.rotation.y = rnd() * Math.PI;
    group.add(cone);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(w * 0.22, h * 0.42, 6, 1), snowCap);
    cap.position.set(cone.position.x, h - h * 0.21 - 6 + 0.5, cone.position.z);
    cap.rotation.y = cone.rotation.y;
    group.add(cap);
  }
  // The Cerro del Cóndor.
  const condor = new THREE.Mesh(new THREE.ConeGeometry(110, 230, 7, 1), rock);
  condor.position.set(-190, 109, 210); group.add(condor);
  const condorCap = new THREE.Mesh(new THREE.ConeGeometry(52, 110, 7, 1), snowCap);
  condorCap.position.set(-190, 170, 210); group.add(condorCap);
  group.renderOrder = -1;
  return { group, materials: peaks };
}

// ---------------------------------------------------------------- the refuge
export function buildRefugio(scene: THREE.Scene, opts: { low: boolean; shadows: boolean; real: boolean }): Refugio {
  const real = opts.real;
  const world = new THREE.Group();
  world.name = 'cumbre-blanca';
  scene.add(world);
  const statics = new THREE.Group();
  world.add(statics);
  const keep: THREE.Object3D[] = [];

  // Materials: photographic in realistic mode, plain colours on phones.
  const snow = real ? surface('sand_01', '#f4f7fb') : std('#eef2f7', 0.95);
  const packed = real ? surface('sand_01', '#d8dde6') : std('#d4dae2', 0.95);
  const asphalt = real ? surface('asphalt_02', '#5a5856') : std('#3e3e40', 0.95);
  const stone = real ? surface('concrete_wall_008', '#9a9288') : std('#8a847c', 0.92);
  const planks = real ? surface('wood_planks', '#8a6a4a') : std('#7a5a3a', 0.8);
  const floorWood = real ? surface('laminate_floor_02', '#9a7a5a') : std('#8a6a4a', 0.85);
  const darkWood = real ? surface('wood_table_001', '#6a4a30') : std('#5a3a22', 0.75);
  const tin = real ? surface('metal_plate', '#6a7078', { metalness: 0.5 }) : std('#5a6068', 0.5, 0.5);
  const ceilingMat = real ? surface('wood_planks', '#a88a6a') : std('#9a7a5a', 0.9);
  const metal = std('#7a8088', 0.4, 0.7), iron = std('#24262a', 0.6, 0.6), dark = std('#1e2024', 0.7), white = std('#ecebe6', 0.6);
  const rockMat = std('#5a5650', 0.95), cloth = std('#e8dcc8', 0.95), red = std('#a8302a', 0.7), blue = std('#2a4a7a', 0.7);
  const blanket = [std('#8a2a2a', 1), std('#2a4a6a', 1), std('#4a6a3a', 1), std('#8a6a2a', 1)];
  const glassMat = std('#a8c0d0', 0.05, 0, { transparent: true, opacity: 0.4 });
  const ember = new THREE.MeshStandardMaterial({ color: '#ff6a20', emissive: '#ff4a10', emissiveIntensity: 1.6, roughness: 0.6 });
  const lampMat = new THREE.MeshStandardMaterial({ color: '#fff4d8', emissive: '#ffd890', emissiveIntensity: 1.6, roughness: 0.4 });
  const windowMat = new THREE.MeshStandardMaterial({ color: '#ffd8a0', emissive: '#ffb860', emissiveIntensity: 1.1, roughness: 0.3 });
  const candleMat = new THREE.MeshStandardMaterial({ color: '#fff0c0', emissive: '#ffc060', emissiveIntensity: 2, roughness: 0.4 });

  // ------------------------------------------------------------ the ground
  const ground = add(statics, B(820, 0.2, 820), snow, 0, -0.1, 0); ground.castShadow = false;
  const patch = (x0: number, x1: number, z0: number, z1: number, mat: THREE.Material, y = 0.008) => { const m = add(statics, B(x1 - x0, 0.02, z1 - z0), mat, (x0 + x1) / 2, y, (z0 + z1) / 2); m.castShadow = false; return m; };
  patch(CARRETERA.x0 - 300, CARRETERA.x1 + 300, CARRETERA.z0 + 0.6, CARRETERA.z1 - 0.6, asphalt, 0.006);
  patch(-3.2, -0.8, TERRAZA.z1, CARRETERA.z0 + 0.6, packed, 0.01); // the path up from the road
  patch(PISTA.x0, PISTA.x1, PISTA.z0, PISTA.z1, packed, 0.009);
  patch(TERRAZA.x0, TERRAZA.x1, TERRAZA.z0, TERRAZA.z1, planks, 0.014);
  patch(HOUSE.x0, HOUSE.x1, HOUSE.z0, HOUSE.z1, floorWood, 0.016);
  patch(LENERA.x0, LENERA.x1, LENERA.z0, LENERA.z1, packed, 0.012);
  patch(MIRADOR.x0, MIRADOR.x1, MIRADOR.z0, MIRADOR.z1, std('#8a8680', 0.95), 0.012); // bare rock, swept by the wind
  patch(20, 24, -7, -5, packed, 0.01); // from the kitchen door to the woodshed
  patch(26, 36, -18, -4, packed, 0.009); // the trodden way up to the weather station
  // Snow banks along the road, ploughed up before the avalanche.
  for (const z of [CARRETERA.z0 + 0.3, CARRETERA.z1 - 0.3]) {
    const bank = add(statics, C(0.5, 0.5, 700, 8), snow, 0, 0.05, z); bank.rotation.z = Math.PI / 2; bank.scale.set(1, 1, 0.6); bank.castShadow = false;
  }

  // ------------------------------------------------------------ walls
  const inRect = (r: { x0: number; x1: number; z0: number; z1: number }, x: number, z: number) => x >= r.x0 - 0.01 && x <= r.x1 + 0.01 && z >= r.z0 - 0.01 && z <= r.z1 + 0.01;
  const WALL_H = 3.4, INNER_H = 3.0, SHED_H = 2.7;
  for (const seg of WALLS as [number, number, number, number, string][]) {
    const [x0, z0, x1, z1, kind] = seg;
    const len = Math.hypot(x1 - x0, z1 - z0), mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
    const ang = x0 === x1 ? 0 : Math.PI / 2;
    if (kind === 'rail') {
      const n = Math.max(1, Math.round(len / 1.6));
      for (let k = 0; k <= n; k++) add(statics, B(0.12, 1.05, 0.12), darkWood, x0 + (x1 - x0) * k / n, 0.52, z0 + (z1 - z0) * k / n);
      add(statics, B(0.08, 0.08, len), darkWood, mx, 1.02, mz, ang);
      add(statics, B(0.05, 0.05, len), darkWood, mx, 0.55, mz, ang).castShadow = false;
      // A ridge of snow along the top rail.
      add(statics, B(0.12, 0.05, len), snow, mx, 1.08, mz, ang).castShadow = false;
      continue;
    }
    if (kind === 'parapet') { add(statics, B(0.5, 0.8, len), stone, mx, 0.4, mz, ang); add(statics, B(0.56, 0.1, len), snow, mx, 0.85, mz, ang).castShadow = false; continue; }
    if (kind === 'inner') { add(statics, B(0.16, INNER_H, len), planks, mx, INNER_H / 2, mz, ang); continue; }
    const shed = inRect(LENERA, mx, mz) && !inRect(HOUSE, mx, mz);
    const h = shed ? SHED_H : WALL_H;
    add(statics, B(0.3, h, len), stone, mx, h / 2, mz, ang);
  }
  // Lintels over the doors, so the walls run on above them, and the sign over each one.
  for (const d of DOORS as { x: number; z: number; w: number; label: string; face: string }[]) {
    const outer = (d.z === HOUSE.z1 || d.x === HOUSE.x1);
    const top = outer ? WALL_H : INNER_H, from = 2.2;
    const alongX = d.face === 'south' || d.face === 'north';
    add(statics, alongX ? B(d.w, top - from, outer ? 0.3 : 0.16) : B(outer ? 0.3 : 0.16, top - from, d.w), outer ? stone : planks, d.x, (top + from) / 2, d.z);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(outer ? 2.6 : 1.5, outer ? 0.36 : 0.24), new THREE.MeshBasicMaterial({ map: sign(d.label, '#2a2018', '#f2e2c0', 1024, 160), toneMapped: false }));
    const off = outer ? 0.17 : 0.1;
    if (d.face === 'south') { m.position.set(d.x, 2.6, d.z + off); }
    else if (d.face === 'north') { m.position.set(d.x, 2.6, d.z - off); m.rotation.y = Math.PI; }
    else if (d.face === 'east') { m.position.set(d.x + off, 2.6, d.z); m.rotation.y = Math.PI / 2; }
    else { m.position.set(d.x - off, 2.6, d.z); m.rotation.y = -Math.PI / 2; }
    world.add(m); keep.push(m);
  }
  // The ceiling of planks and beams inside, then the gable roof with half a metre of snow.
  {
    const cx = (HOUSE.x0 + HOUSE.x1) / 2, cz = (HOUSE.z0 + HOUSE.z1) / 2;
    const inner = add(statics, B(HOUSE.x1 - HOUSE.x0 - 0.3, 0.06, HOUSE.z1 - HOUSE.z0 - 0.3), ceilingMat, cx, INNER_H + 0.03, cz); inner.castShadow = false;
    for (let x = HOUSE.x0 + 2; x < HOUSE.x1; x += 4) add(statics, B(0.22, 0.2, HOUSE.z1 - HOUSE.z0 - 0.3), darkWood, x, INNER_H - 0.1, cz).castShadow = false;
    const w = HOUSE.x1 - HOUSE.x0 + 1.0, half = (HOUSE.z1 - HOUSE.z0) / 2 + 0.6, rise = 3.0, slope = Math.hypot(half, rise);
    for (const s of [-1, 1]) {
      const plane = add(world, B(w, 0.22, slope), tin, cx, WALL_H + rise / 2, cz + s * half / 2);
      plane.rotation.x = s * Math.atan2(rise, half); plane.castShadow = false;
      const cover = add(world, B(w - 0.2, 0.35, slope - 0.3), snow, cx, WALL_H + rise / 2 + 0.28, cz + s * half / 2);
      cover.rotation.x = plane.rotation.x; cover.castShadow = false;
      keep.push(plane, cover);
    }
    for (const s of [-1, 1]) {
      const gable = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-half + 0.6, 0), new THREE.Vector2(half - 0.6, 0), new THREE.Vector2(0, rise - 0.4)])), stone);
      gable.position.set(s < 0 ? HOUSE.x0 - 0.15 : HOUSE.x1 + 0.15, WALL_H, cz); gable.rotation.y = s < 0 ? -Math.PI / 2 : Math.PI / 2; gable.castShadow = true; world.add(gable); keep.push(gable);
    }
    // The chimney of the stove.
    add(statics, B(0.9, 2.4, 0.9), stone, -1.0, WALL_H + 2.4, -7.0).castShadow = false;
    // Windows glowing warm on every outer wall.
    for (const x of [-16, -12, 6, 9]) add(statics, B(1.1, 1.0, 0.06), windowMat, x, 1.7, HOUSE.z1 + 0.16).castShadow = false;
    for (const x of [-17, -13, -6, 0, 9, 16]) add(statics, B(1.1, 1.0, 0.06), windowMat, x, 1.7, HOUSE.z0 - 0.16).castShadow = false;
    for (const z of [-8, -2, 6]) add(statics, B(0.06, 1.0, 1.1), windowMat, HOUSE.x0 - 0.16, 1.7, z).castShadow = false;
    for (const z of [0, 8]) add(statics, B(0.06, 1.0, 1.1), windowMat, HOUSE.x1 + 0.16, 1.7, z).castShadow = false;
  }
  // The lean-to of the woodshed.
  { const r = add(world, B(LENERA.x1 - LENERA.x0 + 0.6, 0.12, LENERA.z1 - LENERA.z0 + 0.6), tin, (LENERA.x0 + LENERA.x1) / 2, SHED_H + 0.1, (LENERA.z0 + LENERA.z1) / 2); r.rotation.z = -0.08; keep.push(r);
    const c = add(world, B(LENERA.x1 - LENERA.x0 + 0.4, 0.25, LENERA.z1 - LENERA.z0 + 0.4), snow, (LENERA.x0 + LENERA.x1) / 2, SHED_H + 0.28, (LENERA.z0 + LENERA.z1) / 2); c.rotation.z = -0.08; c.castShadow = false; keep.push(c); }

  // ------------------------------------------------------------ furniture
  const anim = { flames: [] as THREE.Mesh[], vane: null as THREE.Object3D | null, cups: null as THREE.Object3D | null };
  const rnd = random(7);
  let snowcat: THREE.Group | null = null;
  const lightsAt: [number, number, number, string, number, number][] = [];
  for (const item of FURNITURE as { type: string; x: number; z: number; w: number; d: number; rot?: number; color?: string }[]) {
    const f = footprint(item), w = f.x1 - f.x0, d = f.z1 - f.z0, x = item.x, z = item.z;
    const g = new THREE.Group(); g.position.set(x, 0, z);
    if (item.type === 'snowcat') world.add(g); else statics.add(g);
    const face = ((item.rot ?? 0) * Math.PI) / 2;
    const turned = new THREE.Group(); turned.rotation.y = face; g.add(turned);
    switch (item.type) {
      case 'plaque': {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.7), new THREE.MeshStandardMaterial({ map: sign('REFUGIO CUMBRE BLANCA\n3150 m · Club Andino · 1958', '#6a4a20', '#f4e2b0', 1024, 540), roughness: 0.4, metalness: 0.4 }));
        m.position.set(0, 1.7, 0.02); g.add(m); keep.push(m);
        add(g, B(w, 0.06, 0.06), darkWood, 0, 1.3, 0).castShadow = false;
        break;
      }
      case 'bench': add(turned, B(item.w, 0.06, item.d), darkWood, 0, 0.42); for (const a of [-1, 1]) add(turned, B(0.06, 0.4, item.d - 0.06), darkWood, a * (item.w / 2 - 0.12), 0.2, 0); break;
      case 'scraper': add(g, B(w, 0.04, d), iron, 0, 0.02); add(g, B(0.04, 0.26, d), iron, -w / 2 + 0.03, 0.15, 0); add(g, B(0.04, 0.26, d), iron, w / 2 - 0.03, 0.15, 0); add(g, B(w, 0.03, 0.02), iron, 0, 0.28, 0); break;
      case 'dog': {
        // Pisco: a shaggy mountain mongrel, brown and white, standing in the snow.
        const fur = std('#8a5a2a', 1), furLight = std('#e8dcc8', 1);
        const body = add(g, new THREE.SphereGeometry(0.2, 12, 9), fur, 0, 0.34, 0); body.scale.set(0.8, 0.8, 1.7);
        add(g, new THREE.SphereGeometry(0.12, 10, 8), furLight, 0, 0.5, 0.36);
        add(g, B(0.08, 0.08, 0.12), dark, 0, 0.47, 0.48).castShadow = false;
        for (const s of [-1, 1]) add(g, B(0.05, 0.1, 0.03), fur, s * 0.07, 0.62, 0.34);
        for (const [a, b] of [[-0.08, 0.2], [0.08, 0.2], [-0.08, -0.2], [0.08, -0.2]]) add(g, C(0.03, 0.03, 0.26, 6), b > 0 ? furLight : fur, a, 0.13, b);
        const tail = add(g, C(0.02, 0.035, 0.26, 6), fur, 0, 0.46, -0.36); tail.rotation.x = -0.8;
        break;
      }
      case 'bunk': {
        // Two beds, a ladder, a woolly blanket on each.
        const long = item.d > item.w;
        const L = long ? item.d : item.w, S = long ? item.w : item.d;
        const inner = new THREE.Group(); inner.rotation.y = long ? 0 : Math.PI / 2; g.add(inner);
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(inner, B(0.07, 1.8, 0.07), darkWood, a * (S / 2 - 0.04), 0.9, b * (L / 2 - 0.04));
        for (const y of [0.35, 1.3]) {
          add(inner, B(S, 0.08, L), darkWood, 0, y, 0);
          add(inner, B(S - 0.1, 0.14, L - 0.1), cloth, 0, y + 0.11, 0).castShadow = false;
          add(inner, B(S - 0.06, 0.04, L * 0.6), blanket[Math.floor(rnd() * 4)], 0, y + 0.2, L * 0.15).castShadow = false;
        }
        for (let k = 0; k < 4; k++) add(inner, B(0.04, 0.04, 0.32), darkWood, S / 2 + 0.01, 0.5 + k * 0.3, L / 2 - 0.3).castShadow = false;
        break;
      }
      case 'locker': add(g, B(w, 1.9, d), std('#5a6a5a', 0.6, 0.3), 0, 0.95); for (let k = 0; k < 3; k++) add(g, B(0.02, 0.2, 0.02), metal, -w / 2 + 0.4 + k * 0.45, 1.1, d / 2 + 0.01).castShadow = false; break;
      case 'nightstand': add(g, B(w, 0.56, d), darkWood, 0, 0.28); add(g, B(w, 0.04, d), darkWood, 0, 0.58);
        // Doña Rosa's pot, wrapped in a cloth.
        add(g, C(0.18, 0.15, 0.2, 14), std('#3a3a3a', 0.5, 0.5), 0, 0.7, 0); add(g, C(0.2, 0.2, 0.03, 14), std('#c84a2a', 0.95), 0, 0.81, 0).castShadow = false;
        break;
      case 'stove': {
        // The iron stove: a box on legs, the door glowing, a kettle, and a pipe to the ceiling.
        add(g, B(w - 0.2, 0.7, d - 0.2), iron, 0, 0.55);
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, B(0.08, 0.2, 0.08), iron, a * (w / 2 - 0.15), 0.1, b * (d / 2 - 0.15));
        add(g, B(0.45, 0.3, 0.02), ember, 0, 0.5, d / 2 - 0.09).castShadow = false;
        add(g, C(0.14, 0.16, 0.2, 12), metal, 0.25, 1.0, 0);
        const pipe = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-0.2, 0.9, -0.1), new THREE.Vector3(-0.2, 1.8, -0.1), new THREE.Vector3(-0.1, 2.4, -0.05), new THREE.Vector3(0, INNER_H, 0)]), 16, 0.09, 10, false);
        add(g, pipe, iron, 0, 0, 0).castShadow = false;
        lightsAt.push([x, 0.9, z + 0.8, '#ff8a3a', 4, 7]);
        for (let j = 0; j < 3; j++) { const fl = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.18, 7, 1, true), new THREE.MeshBasicMaterial({ color: '#ffb040', transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false })); fl.position.set(x - 0.12 + j * 0.12, 0.47, z + d / 2 - 0.1); world.add(fl); anim.flames.push(fl); }
        break;
      }
      case 'woodbox': add(g, B(w, 0.5, d), planks, 0, 0.25); for (let k = 0; k < 4; k++) { const l = add(g, C(0.06, 0.06, w - 0.1, 7), std('#5a3a22', 0.95), 0, 0.52, -d / 2 + 0.12 + k * 0.12); l.rotation.z = Math.PI / 2; l.castShadow = false; } break;
      case 'table': add(g, B(w, 0.05, d), darkWood, 0, 0.74); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, B(0.06, 0.72, 0.06), darkWood, a * (w / 2 - 0.08), 0.36, b * (d / 2 - 0.08));
        add(g, C(0.04, 0.035, 0.1, 10), white, 0, 0.82, -0.3).castShadow = false; add(g, C(0.04, 0.035, 0.1, 10), white, 0.1, 0.82, 0.3).castShadow = false; break;
      case 'longtable': {
        add(g, B(w, 0.06, d), darkWood, 0, 0.75);
        for (let k = -3; k <= 3; k++) for (const b of [-1, 1]) add(g, B(0.07, 0.73, 0.07), darkWood, k * (w / 6.6), 0.365, b * (d / 2 - 0.08));
        for (let k = 0; k < 10; k++) { const px = -w / 2 + 0.4 + k * (w - 0.8) / 9; for (const s of [-1, 1]) add(g, C(0.045, 0.04, 0.1, 10), k % 3 ? white : red, px, 0.83, s * 0.25).castShadow = false; }
        for (let k = 0; k < 3; k++) { add(g, C(0.05, 0.05, 0.12, 10), white, -2 + k * 2, 0.84, 0); add(g, C(0.012, 0.012, 0.06, 6), candleMat, -2 + k * 2, 0.93, 0).castShadow = false; }
        // A cake with eighteen candles, waiting for midnight.
        add(g, C(0.18, 0.18, 0.12, 18), std('#f2e2d0', 0.8), 0.6, 0.84, 0);
        break;
      }
      case 'mat': add(g, B(w, 0.08, d), blue, 0, 0.04).castShadow = false; add(g, B(w - 0.1, 0.03, 0.6), blanket[Math.floor(rnd() * 4)], 0, 0.1, d / 2 - 0.45).castShadow = false; break;
      case 'lectern': {
        add(g, B(0.3, 1.0, 0.3), darkWood, 0, 0.5); const top = add(g, B(0.6, 0.05, 0.5), darkWood, 0, 1.05, 0); top.rotation.x = 0.25;
        // The book of the refuge, open.
        for (const s of [-1, 1]) { const page = add(g, B(0.25, 0.03, 0.36), std('#f2e8d0', 0.9), s * 0.13, 1.1, 0); page.rotation.set(0.25, 0, -s * 0.06); page.castShadow = false; }
        break;
      }
      case 'radiodesk': {
        add(g, B(w, 0.05, d), darkWood, 0, 0.74); add(g, B(0.05, 0.72, d - 0.1), darkWood, -w / 2 + 0.05, 0.36, 0); add(g, B(0.05, 0.72, d - 0.1), darkWood, w / 2 - 0.05, 0.36, 0);
        // The radio: a grey box with dials and a green light, the microphone, the map on the wall.
        add(g, B(0.6, 0.28, 0.32), std('#5a5e62', 0.5, 0.4), 0.3, 0.92, -0.15);
        add(g, B(0.5, 0.08, 0.02), std('#0a1a10', 0.3, 0, { emissive: '#40e080', emissiveIntensity: 0.9 }), 0.3, 0.98, 0.02).castShadow = false;
        add(g, C(0.03, 0.05, 0.1, 10), dark, -0.3, 0.82, 0.05); add(g, C(0.035, 0.035, 0.08, 10), dark, -0.3, 0.93, 0.05);
        add(g, C(0.01, 0.01, 1.6, 6), metal, 0.8, 1.6, -0.3).castShadow = false;
        const map = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.8), new THREE.MeshStandardMaterial({ map: sign('PASO DEL CÓNDOR\nMendoza ← → Santiago', '#e8e0c8', '#3a2a1a', 768, 512), roughness: 0.9 }));
        map.position.set(-0.3, 1.7, -d / 2 + 0.02); g.add(map); keep.push(map);
        break;
      }
      case 'chair': add(turned, B(0.46, 0.05, 0.46), darkWood, 0, 0.44); add(turned, B(0.46, 0.5, 0.05), darkWood, 0, 0.72, -0.21); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(turned, B(0.04, 0.44, 0.04), darkWood, a * 0.2, 0.22, b * 0.2); break;
      case 'armchair': { const fabric = std('#6a3a2a', 0.95); add(turned, B(item.w, 0.3, item.d - 0.36), fabric, 0, 0.15, -0.18); add(turned, B(item.w, 0.12, item.d), fabric, 0, 0.36); /* the cushion overhangs the base: the legs of whoever sits hang free */ add(turned, B(item.w, 0.55, 0.18), fabric, 0, 0.7, -item.d / 2 + 0.09); for (const s of [-1, 1]) add(turned, B(0.16, 0.2, item.d), fabric, s * (item.w / 2 - 0.08), 0.52, 0); break; }
      case 'bootrack': {
        add(g, B(w, 0.05, d), darkWood, 0, 0.3); add(g, B(w, 0.05, d), darkWood, 0, 0.88);
        for (const a of [-1, 1]) add(g, B(0.05, 0.9, d), darkWood, a * (w / 2 - 0.03), 0.45, 0);
        const n = Math.floor(w / 0.3);
        for (let k = 0; k < n; k++) for (const y of [0.33, 0.06]) add(g, B(0.11, 0.24, 0.3), std(['#3a2a1a', '#2a2a2a', '#6a3a1a', '#4a4a3a'][k % 4], 0.8), -w / 2 + 0.18 + k * 0.29, y + 0.12, 0).castShadow = false;
        break;
      }
      case 'dryrack': {
        const long = item.d > item.w; const L = long ? item.d : item.w;
        const inner = new THREE.Group(); inner.rotation.y = long ? 0 : Math.PI / 2; g.add(inner);
        for (const b of [-1, 1]) add(inner, B(0.06, 1.8, 0.06), darkWood, 0, 0.9, b * (L / 2 - 0.05));
        add(inner, C(0.02, 0.02, L, 6), metal, 0, 1.75, 0).rotation.x = Math.PI / 2;
        const n = Math.floor(L / 0.55);
        for (let k = 0; k < n; k++) add(inner, B(0.04, 0.7 + rnd() * 0.3, 0.45), std(['#c84a2a', '#2a5a8a', '#e8e0d0', '#5a8a3a', '#e0c040', '#3a3a3a'][k % 6], 0.95), 0, 1.3, -L / 2 + 0.35 + k * 0.55).castShadow = false;
        break;
      }
      case 'stool': add(g, C(0.2, 0.2, 0.05, 14), darkWood, 0, 0.43); for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2; add(g, C(0.02, 0.025, 0.42, 6), darkWood, Math.sin(a) * 0.13, 0.21, Math.cos(a) * 0.13); } break;
      case 'bucket': add(g, C(0.17, 0.14, 0.33, 14), metal, 0, 0.165); add(g, C(0.15, 0.15, 0.01, 14), std('#9ac0d8', 0.1), 0, 0.3, 0).castShadow = false; break;
      case 'heater': add(g, B(w, 0.55, d), white, 0, 0.3); for (let k = 0; k < 8; k++) add(g, B(0.04, 0.45, 0.02), std('#cfcfcf', 0.5), -w / 2 + 0.15 + k * 0.13, 0.3, d / 2 + 0.01).castShadow = false; break;
      case 'range': add(g, B(w, 0.88, d), std('#d8d8d4', 0.4, 0.3), 0, 0.44); for (let k = 0; k < 4; k++) add(g, C(0.12, 0.12, 0.02, 12), iron, -0.5 + (k % 2) * 1.0 * 0.6 + (k > 1 ? 0.3 : 0), 0.9, (k > 1 ? 0.15 : -0.15)).castShadow = false;
        add(g, C(0.22, 0.2, 0.3, 16), metal, 0.3, 1.05, 0); break; // the soup pot
      case 'fridge': add(g, B(w, 1.8, d), white, 0, 0.9); add(g, B(0.03, 0.5, 0.03), metal, w / 2 - 0.1, 1.2, d / 2 + 0.02).castShadow = false; break;
      case 'counter': add(g, B(w, 0.88, d), planks, 0, 0.44); add(g, B(w + 0.04, 0.05, d + 0.04), std('#5a5a58', 0.5), 0, 0.9);
        for (let k = 0; k < 5; k++) add(g, C(0.1, 0.09, 0.14, 12), k % 2 ? white : std('#c86a2a', 0.8), 0, 1.0, -d / 2 + 0.4 + k * 0.8).castShadow = false; break;
      case 'worktable': add(g, B(w, 0.06, d), planks, 0, 0.87); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, B(0.07, 0.85, 0.07), darkWood, a * (w / 2 - 0.08), 0.42, b * (d / 2 - 0.08));
        for (let k = 0; k < 6; k++) add(g, new THREE.SphereGeometry(0.07, 8, 6), std(k % 2 ? '#c8a050' : '#e0c890', 0.8), -0.6 + k * 0.24, 0.94, 0.1).castShadow = false; break;
      case 'pantry': add(g, B(w, 2.0, d), darkWood, 0, 1.0); for (let y = 0; y < 4; y++) for (let k = 0; k < Math.floor(d / 0.35); k++) add(g, B(0.2, 0.22, 0.2), k % 3 ? std('#c8b890', 0.8) : std('#a83a2a', 0.7), -w / 2 + 0.12, 0.35 + y * 0.48, -d / 2 + 0.2 + k * 0.35).castShadow = false; break;
      case 'altar': {
        add(g, B(w, 0.92, d), cloth, 0, 0.46); add(g, B(w + 0.04, 0.04, d + 0.04), white, 0, 0.94);
        // A small cross, candles and a framed photo.
        add(g, B(0.04, 0.4, 0.03), darkWood, 0, 1.2, -0.15); add(g, B(0.22, 0.04, 0.03), darkWood, 0, 1.28, -0.15);
        for (const a of [-0.5, -0.35, 0.35, 0.5]) { add(g, C(0.025, 0.025, 0.14, 8), white, a, 1.03, 0.05).castShadow = false; add(g, new THREE.SphereGeometry(0.02, 6, 5), candleMat, a, 1.12, 0.05).castShadow = false; }
        lightsAt.push([x, 1.4, z + 0.6, '#ffc070', 1.6, 4]);
        break;
      }
      case 'sacks': for (let k = 0; k < 4; k++) { const s = add(g, new THREE.SphereGeometry(0.32, 10, 8), std('#c8b080', 1), -w / 4 + (k % 2) * w / 2, 0.28, -d / 4 + Math.floor(k / 2) * d / 2); s.scale.set(1, 0.85, 1.1); } break;
      case 'woodpile': {
        add(g, B(w, 0.1, d), darkWood, 0, 0.05);
        const n = Math.floor(d / 0.2);
        for (let y = 0; y < 6; y++) for (let k = 0; k < n; k++) { const l = add(g, C(0.09, 0.09, w - 0.1, 7), std(k % 2 ? '#6a4a2a' : '#7a5a3a', 0.95), 0, 0.19 + y * 0.18, -d / 2 + 0.1 + k * 0.2); l.rotation.z = Math.PI / 2; l.castShadow = y === 5; }
        break;
      }
      case 'genshed': add(g, B(w, 2.0, d), tin, 0, 1.0); { const r = add(g, B(w + 0.3, 0.1, d + 0.3), tin, 0, 2.08, 0); r.rotation.x = 0.06; } add(g, B(w + 0.2, 0.2, d + 0.2), snow, 0, 2.2, 0).castShadow = false;
        add(g, B(0.9, 1.7, 0.04), dark, -0.5, 0.85, d / 2 + 0.01).castShadow = false; break;
      case 'tank': { const t = add(g, C(w / 2 - 0.05, w / 2 - 0.05, w + 0.6, 16), std('#c8302a', 0.5, 0.4), 0, w / 2, 0); t.rotation.x = Math.PI / 2; t.scale.set(1, (d - 0.05) / (w + 0.6), 1); add(g, B(w * 0.8, 0.06, d * 0.8), snow, 0, w + 0.02, 0).castShadow = false; break; }
      case 'screen': {
        // The white louvred box of the thermometers on four legs.
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, B(0.06, 1.2, 0.06), white, a * (w / 2 - 0.05), 0.6, b * (d / 2 - 0.05));
        add(g, B(w, 0.7, d), white, 0, 1.55); for (let k = 0; k < 6; k++) add(g, B(w + 0.02, 0.03, 0.02), std('#d8d8d8', 0.6), 0, 1.28 + k * 0.1, d / 2 + 0.01).castShadow = false;
        add(g, B(w + 0.1, 0.06, d + 0.1), white, 0, 1.93); add(g, B(w, 0.12, d), snow, 0, 2.02).castShadow = false;
        break;
      }
      case 'mast': {
        add(g, C(0.05, 0.07, 6, 8), metal, 0, 3);
        const vane = new THREE.Group(); vane.position.set(0, 6.0, 0); g.add(vane); anim.vane = vane;
        add(vane, B(0.04, 0.04, 0.9), metal, 0, 0, 0); add(vane, B(0.02, 0.2, 0.25), metal, 0, 0, -0.42);
        const cups = new THREE.Group(); cups.position.set(0, 5.6, 0); g.add(cups); anim.cups = cups;
        for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2; add(cups, C(0.008, 0.008, 0.35, 4), metal, Math.sin(a) * 0.17, 0, Math.cos(a) * 0.17).rotation.set(Math.PI / 2, a, 0); add(cups, new THREE.SphereGeometry(0.06, 8, 6, 0, Math.PI), metal, Math.sin(a) * 0.34, 0, Math.cos(a) * 0.34); }
        break;
      }
      case 'gauge': add(g, C(0.1, 0.1, 1.0, 12), metal, 0, 0.5); add(g, C(0.13, 0.1, 0.12, 12), metal, 0, 1.06); break;
      case 'stone': { const r = add(g, new THREE.DodecahedronGeometry(0.6, 0), std('#e8e6e0', 0.9), 0, 0.3, 0); r.scale.set(w / 1.2, 0.68, d / 1.2); break; } // the white stone of the viewpoint
      case 'rock': { const r = add(g, new THREE.DodecahedronGeometry(1, 0), rockMat, 0, 0.7, 0); r.scale.set(w / 2, 1.0, d / 2); r.rotation.y = rnd() * 3; const cap = add(g, new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), snow, 0, 1.15, 0); cap.scale.set(w * 0.38, 0.35, d * 0.38); cap.castShadow = false; break; }
      case 'binoculars': add(g, C(0.05, 0.07, 1.1, 8), metal, 0, 0.55); for (const s of [-1, 1]) { const tube = add(g, C(0.06, 0.06, 0.3, 10), std('#2a5a8a', 0.4, 0.5), s * 0.07, 1.22, 0); tube.rotation.x = Math.PI / 2; } break;
      case 'trailsign': {
        for (const a of [-0.5, 0.5]) add(g, B(0.08, 1.6, 0.08), darkWood, a, 0.8, 0);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.5), new THREE.MeshStandardMaterial({ map: sign('SENDERO DEL CÓNDOR\nSolo con buen tiempo', '#f2c030', '#1a1a1a', 768, 320), roughness: 0.8 }));
        m.position.set(0, 1.4, 0.05); g.add(m); keep.push(m);
        break;
      }
      case 'pole': add(g, C(0.05, 0.06, 2.0, 8), dark, 0, 1.0); add(g, C(0.055, 0.055, 0.3, 8), std('#e86a2a', 0.6), 0, 1.75); break;
      case 'bus': {
        // The international bus: long and white with a blue stripe, the windows lit, snow on the roof.
        const bodyMat = std('#e8e8e4', 0.4, 0.3);
        add(g, B(w, 2.6, d - 0.1), bodyMat, 0, 1.75);
        add(g, B(w + 0.02, 0.4, d - 0.08), std('#1e3a6a', 0.4, 0.3), 0, 1.0);
        for (const s of [-1, 1]) add(g, B(w - 1.4, 0.8, 0.02), windowMat, -0.3, 2.35, s * (d / 2 - 0.04)).castShadow = false;
        add(g, B(0.02, 1.3, d - 0.4), glassMat, w / 2 + 0.01, 2.2, 0).castShadow = false;
        add(g, B(w - 0.2, 0.25, d - 0.3), snow, 0, 3.15, 0).castShadow = false;
        for (const a of [-w / 2 + 1.6, -w / 2 + 3.0, w / 2 - 2.0]) for (const s of [-1, 1]) { const wh = add(g, C(0.5, 0.5, 0.3, 16), dark, a, 0.5, s * (d / 2 - 0.15)); wh.rotation.x = Math.PI / 2; }
        lightsAt.push([x, 2.4, z - 2.6, '#ffd8a0', 3, 9]);
        break;
      }
      case 'car': {
        const paint = std(item.color ?? '#8a1e1e', 0.35, 0.5);
        add(g, B(w, 0.7, d), paint, 0, 0.6); add(g, B(w * 0.55, 0.5, d - 0.12), paint, -0.2, 1.2);
        add(g, B(w * 0.55 + 0.02, 0.36, d - 0.1), glassMat, -0.2, 1.2, 0).castShadow = false;
        add(g, B(w * 0.5, 0.12, d - 0.2), snow, -0.2, 1.51, 0).castShadow = false;
        for (const a of [-1, 1]) for (const s of [-1, 1]) { const wh = add(g, C(0.32, 0.32, 0.22, 14), dark, a * (w / 2 - 0.8), 0.32, s * (d / 2 - 0.08)); wh.rotation.x = Math.PI / 2; }
        break;
      }
      case 'snowcat': {
        // The red snowcat of Vialidad, with its tracks, cab and blade; it only comes at dawn.
        snowcat = g;
        const paint = std('#c8302a', 0.4, 0.3);
        for (const s of [-1, 1]) add(turned, B(0.7, 0.8, item.d), dark, s * (item.w / 2 - 0.35), 0.4, 0);
        add(turned, B(item.w - 1.0, 0.7, item.d - 0.6), paint, 0, 1.05, 0);
        add(turned, B(item.w - 0.8, 1.2, 1.8), paint, 0, 1.95, 0.4); add(turned, B(item.w - 0.78, 0.7, 1.82), glassMat, 0, 2.1, 0.4).castShadow = false;
        add(turned, B(item.w + 0.6, 0.9, 0.2), std('#f2c030', 0.5, 0.3), 0, 0.5, item.d / 2 + 0.3);
        for (const s of [-1, 1]) add(turned, B(0.25, 0.15, 0.05), lampMat, s * 0.6, 2.0, 1.32).castShadow = false;
        add(turned, B(0.3, 0.12, 0.3), std('#f2a020', 0.4, 0, { emissive: '#f28020', emissiveIntensity: 1.5 }), 0, 2.62, 0.2).castShadow = false;
        break;
      }
      default: add(g, B(w, 0.8, d), dark, 0, 0.4);
    }
  }
  // Snow drifts round the house and along the paths (decoration only, away from where people walk).
  {
    const n = opts.low ? 70 : 180;
    const drifts = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), snow, n);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const busy = (x: number, z: number) => (FURNITURE as { x: number; z: number; w: number; d: number }[]).some(it => Math.abs(it.x - x) < it.w / 2 + 2 && Math.abs(it.z - z) < it.d / 2 + 2)
      || (x > HOUSE.x0 - 2 && x < HOUSE.x1 + 2 && z > HOUSE.z0 - 2 && z < TERRAZA.z1 + 2) || (z > CARRETERA.z0 - 2 && z < CARRETERA.z1 + 1) || (Math.abs(x + 2) < 4 && z > 10)
      || (x > LENERA.x0 - 3 && x < 40 && z > -30 && z < -2) || (x > MIRADOR.x0 - 2 && x < MIRADOR.x1 + 2 && z > MIRADOR.z0 - 2 && z < MIRADOR.z1 + 2) || (x < -36 && z > -4 && z < 16)
      || (x > PISTA.x0 - 1 && x < PISTA.x1 + 1 && z > PISTA.z0 - 1 && z < PISTA.z1 + 1)
      || SCENES.some(sc => Math.hypot(sc.spot.x - x, sc.spot.z - z) < 3) || CROWD.some(c => Math.hypot(c.x - x, c.z - z) < 3);
    const r2 = random(42);
    let i = 0, guard = 0;
    while (i < n && guard++ < 20000) {
      const x = -60 + r2() * 128, z = -44 + r2() * 100;
      if (busy(x, z)) continue;
      p.set(x, -0.05, z); q.setFromEuler(new THREE.Euler(0, r2() * 6, 0)); const k = 0.6 + r2() * 1.6; s.set(k * 1.4, k * 0.35, k);
      drifts.setMatrixAt(i++, m.compose(p, q, s));
    }
    drifts.count = i;
    drifts.receiveShadow = true;
    world.add(drifts); keep.push(drifts);
  }

  // ------------------------------------------------------------ lights
  // Warm bulbs in every room (the generator runs till midnight, then the lanterns),
  // the stove, the candles of the chapel, the lantern over the door, the bus.
  const lamps: { light: THREE.PointLight; base: number }[] = [];
  const lampSpots: [number, number, number, string, number, number][] = [
    [-14, 2.6, -5, '#ffd8a0', 5, 10], [-14, 2.6, 7, '#ffd8a0', 4, 9], [2, 2.6, -6, '#ffd8a0', 7, 14], [2, 2.6, 1, '#ffd8a0', 5, 10],
    [-2, 2.6, 8, '#ffe0b0', 4, 8], [8, 2.6, 8, '#ffe0b0', 4, 8], [16, 2.6, -5, '#ffe0b0', 5, 10], [-2, 2.6, 13, '#ffc880', 5, 9],
    ...lightsAt,
  ];
  for (const [x, y, z, color, intensity, range] of lampSpots) {
    if (opts.low && intensity < 4) continue;
    const l = new THREE.PointLight(color, intensity, range, 1.6);
    l.position.set(x, y, z); world.add(l); lamps.push({ light: l, base: intensity });
    if (y > 2.4) add(statics, new THREE.SphereGeometry(0.1, 10, 8), lampMat, x, y + 0.15, z).castShadow = false;
  }
  // The snowcat's headlights, only at dawn.
  const catLight = new THREE.SpotLight('#fff2d0', 0, 30, 0.6, 0.5, 1.2);
  catLight.position.set(4.5, 2.2, 35); catLight.target.position.set(4.5, 0, 26); world.add(catLight, catLight.target);

  if (real) fitSurfaces(world);
  batchStatic(statics, keep);

  // ------------------------------------------------------------ people
  const npcs: Npc[] = [];
  // Realistic bodies sit a little lower than the simple ones: lift them so their shoes stay on the floor
  // and they sit on the bench, not in it (checked vertex by vertex in the browser).
  const seatLift = (seat?: boolean) => (seat ? (real ? 0.06 : 0.04) : 0); // hips rest on the seat, never inside it (per-vertex browser check)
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
    const look = talk ? CROWD_LOOKS[i] : { ...TRAVELLERS[i % TRAVELLERS.length], seed: 500 + i * 7 };
    const person = makePerson(look, c.pose, { seat: any.seat, mood: any.mood });
    person.root.position.set(c.x, (any.y ?? 0) + seatLift(any.seat), c.z); person.root.rotation.y = c.heading;
    world.add(person.root);
    npcs.push({ person, x: c.x, z: c.z, y: any.y ?? 0, heading: c.heading, baseMood: any.mood ?? 'neutral', seated: Boolean(any.seat), talk: talk ? String(i) : undefined, key: talk ? undefined : `refugio-${i}`, body: look.body, seed: (talk ? 300 : 500) + i });
  });
  crowd(CROWD, true);
  crowd(FILLERS, false);
  const movers: Mover[] = [];
  WALKERS.forEach((walker, i) => {
    const person = makePerson(walker.look as Look, 'stand', {});
    if ((walker as Walker & { carry?: boolean }).carry) {
      const held = new THREE.Group(); held.position.set(0, 1.0, 0.34); person.root.add(held);
      if (i === 0) {
        // An armful of logs from the woodshed.
        for (let k = 0; k < 4; k++) { const l = add(held, C(0.07, 0.07, 0.5, 7), std('#6a4a2a', 0.95), 0, (k % 2) * 0.12, -0.06 + Math.floor(k / 2) * 0.12); l.rotation.z = Math.PI / 2; l.castShadow = false; }
      } else {
        // A tray with a thermos and cups of tea.
        add(held, B(0.5, 0.03, 0.34), darkWood).castShadow = false;
        add(held, C(0.05, 0.05, 0.26, 10), red, -0.15, 0.14, 0).castShadow = false;
        for (let k = 0; k < 4; k++) add(held, C(0.04, 0.035, 0.08, 10), white, 0.02 + (k % 2) * 0.13, 0.05, -0.07 + Math.floor(k / 2) * 0.14).castShadow = false;
      }
    }
    world.add(person.root);
    movers.push({ walker, person, offset: i * 13.7, x: walker.path[0][0], z: walker.path[0][1], body: (walker.look as Look).body, seed: 900 + i * 3, key: `paseo-${i}` });
  });

  const spots = SCENES.map(s => { const spot = buildSpot(s.id, s.spot.x, s.spot.z); world.add(spot.group); return spot; });

  // ------------------------------------------------------------ the sky
  const sky = new THREE.Group(); sky.name = 'cielo'; scene.add(sky);
  const dome = skyDome(); sky.add(dome.dome);
  const hills = mountains(opts.low); sky.add(hills.group);
  const dot = dotTexture();
  // Stars, sharp at 3150 metres once the clouds open.
  const STARS = opts.low ? 500 : 1400;
  const starPos = new Float32Array(STARS * 3);
  { const r3 = random(1987); for (let i = 0; i < STARS; i++) { const a = r3() * Math.PI * 2, y = 0.08 + r3() * 0.92, rr = Math.sqrt(1 - y * y); starPos.set([Math.cos(a) * rr * SKY_R * 0.95, y * SKY_R * 0.95, Math.sin(a) * rr * SKY_R * 0.95], i * 3); } }
  const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ color: '#ffffff', size: 2.2, map: dot, transparent: true, opacity: 0, depthWrite: false, fog: false, sizeAttenuation: false });
  const stars = new THREE.Points(starGeo, starMat); stars.renderOrder = -3; stars.frustumCulled = false; sky.add(stars);
  // Snowflakes that fall slowly round the camera and drift with the wind.
  const FLAKES = opts.low ? 900 : 2600;
  const flakePos = new Float32Array(FLAKES * 3);
  const flakeGeo = new THREE.BufferGeometry(); flakeGeo.setAttribute('position', new THREE.BufferAttribute(flakePos, 3));
  const flakeMat = new THREE.PointsMaterial({ color: '#ffffff', size: opts.low ? 0.09 : 0.07, map: dot, transparent: true, opacity: 0, depthWrite: false });
  const flakes = new THREE.Points(flakeGeo, flakeMat); flakes.frustumCulled = false; world.add(flakes);
  const drops = Array.from({ length: FLAKES }, () => ({ x: (rnd() - 0.5) * 40, y: rnd() * 16, z: (rnd() - 0.5) * 40, v: 0.8 + rnd() * 0.9, p: rnd() * 6 }));
  let snowOn = false;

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
  let k = 0;
  function applySky() {
    (dome.material.uniforms.uPhase as { value: number }).value = k;
    const night = k <= 1 ? Math.min(1, k * 1.6) : Math.max(0, 1 - (k - 1) * 2.5);
    starMat.opacity = snowOn ? night * 0.15 : night * 0.95;
    flakeMat.opacity = snowOn ? 0.9 : 0;
    const [snowCap] = [hills.materials[2]];
    snowCap.color.set(k > 1.5 ? '#f2d8d0' : k > 0.5 ? '#6a7488' : '#a8b4c8');
    if (scene.fog) { const fog = scene.fog as THREE.Fog; fog.color.set(k > 1.5 ? '#b8a8b0' : snowOn ? '#1a2234' : k > 0.5 ? '#0e1424' : '#3a4664'); fog.far = snowOn ? 90 : k > 1.5 ? 380 : 260; fog.near = snowOn ? 6 : 40; }
    if (scene.background instanceof THREE.Color) scene.background.set(k > 1.5 ? '#a8a0b0' : k > 0.5 ? '#0a0e1a' : '#2a3450');
    for (const l of lamps) l.light.intensity = l.base * (k > 1.5 ? 0.7 : 1);
    if (snowcat) snowcat.visible = k >= 1.99;
    catLight.intensity = k >= 1.99 ? 18 : 0;
  }
  applySky();
  function setSky(phase: number) { k = Number.isFinite(phase) ? Math.max(0, Math.min(2, phase)) : 0; applySky(); }
  function setSnow(on: boolean) { snowOn = Boolean(on); applySky(); }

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
    sky.position.copy(camera.position);
    for (const spot of spots) {
      spot.gem.position.y = 2.3 + Math.sin(t * 2 + spot.group.position.x) * 0.12;
      spot.gem.rotation.y += dt * 1.5;
      spot.ring.scale.setScalar(1 + Math.sin(t * 3) * 0.03);
    }
    for (let i = 0; i < anim.flames.length; i++) { const fl = anim.flames[i]; fl.scale.set(1, 0.7 + Math.sin(t * (9 + i * 2.3) + i) * 0.3, 1); }
    if (anim.cups) anim.cups.rotation.y += dt * (snowOn ? 6 : 2.5);
    if (anim.vane) anim.vane.rotation.y = Math.sin(t * 0.3) * 0.4 + (k > 1.2 ? Math.PI : 0);
    if (snowOn) {
      const cx = camera.position.x, cz = camera.position.z;
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        d.y -= d.v * dt;
        const sway = Math.sin(t * 0.8 + d.p) * 0.4;
        if (d.y < 0 || Math.abs(d.x - cx) > 22 || Math.abs(d.z - cz) > 22) { d.y = 10 + rnd() * 6; d.x = cx + (rnd() - 0.5) * 40; d.z = cz + (rnd() - 0.5) * 40; }
        d.x += dt * 0.6;
        flakePos.set([d.x + sway, d.y, d.z], i * 3);
      }
      flakeGeo.attributes.position.needsUpdate = true;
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
      npc.person.root.visible = d < far;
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

  return { npcs, movers, spots, animate, setSceneMood, setSky, setSnow, bodies, say };
}
