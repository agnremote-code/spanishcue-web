// Tinta Brava · the tattoo studio in three.js: the street with the Café
// Brújula across the road, the glass shopfront, the waiting room with the
// flash wall, the reception counter, the laser room, the tattoo floor with
// four stations, the private booth, Mónica's office (La Vieja in her glass
// case), the back room and the courtyard with the lemon tree. Everything is
// drawn from layout.mjs, so what you see is what you bump into. The day moves
// on with the lesson: midday light at eleven, the sunset, night at closing
// time (setDay). In realistic mode floors and walls are photographic surfaces
// (app/mundo-real) and the people get real bodies (enableRealPeople, called
// by World3D first).
import * as THREE from 'three';
import { batchStatic, canvas, random } from '../noche-abierta/build3d';
import { addBlobShadow, animatePerson, createPerson, setMood, setPose, type Look, type Person } from '../noche-abierta/people3d';
import { fitSurfaces, surface } from '../mundo-real/real3d';
import {
  BACK, BOOTH, BUILDING, CHATTER, CROWD, DOORS, FILLERS, FLOOR, FURNITURE, LASER, OFFICE, PATIO, RECEPTION, SCENES, STREET, WAITING, WALKERS, WALLS,
  footprint, walkerAt, type Walker,
} from './layout.mjs';

export type Npc = { person: Person; scene?: string; main?: boolean; x: number; z: number; y: number; heading: number; baseMood: string; seated?: boolean; talk?: string; key?: string; body?: string; seed: number; angryUntil?: number; kids?: number };
export type Mover = { walker: Walker; person: Person; offset: number; x: number; z: number; moving?: boolean; body?: string; seed: number; key: string; angryUntil?: number; heading?: number };
export type Spot = { id: string; group: THREE.Group; ring: THREE.Mesh; gem: THREE.Mesh; material: THREE.MeshBasicMaterial };
export type Body = { x: number; z: number; radius?: number; who: Npc | Mover };
export type Estudio = {
  npcs: Npc[];
  movers: Mover[];
  spots: Spot[];
  animate: (t: number, dt: number, px: number, pz: number, camera: THREE.Camera) => void;
  setSceneMood: (id: string | null, mood: string | null) => void;
  /** The day follows the lesson: 0 midday, 1 the sunset, 2 night at closing time. */
  setDay: (phase: number) => void;
  bodies: () => Body[];
  say: (who: Npc | Mover, text: string, seconds?: number, yell?: boolean) => void;
};

// People currently speaking in an open scene.
export const talking = new WeakSet<Person>();

const std = (color: string, roughness = 0.8, metalness = 0, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
const B = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const C = (rt: number, rb: number, h: number, s = 14) => new THREE.CylinderGeometry(rt, rb, h, s);
function add(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0, ry = 0) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true;
  parent.add(m);
  return m;
}
function sign(text: string, bg = '#141414', fg = '#f4ead0', w = 512, h = 128, font = 'Georgia, serif') {
  return canvas(w, h, ctx => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = fg; ctx.lineWidth = 4; ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = fg; ctx.font = `700 ${Math.round(h * (text.length > 14 ? 0.3 : 0.42))}px ${font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2, h / 2 + 2);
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
// The flash sheets: rows of little drawings (swallows, anchors, roses, hearts) on paper.
function flashTexture(seed: number) {
  const r = random(seed);
  return canvas(512, 256, ctx => {
    ctx.fillStyle = '#f2e8d2'; ctx.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 24; i++) {
      const x = 32 + (i % 8) * 62, y = 40 + Math.floor(i / 8) * 80;
      ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = 3;
      ctx.fillStyle = ['#c8282a', '#1f6a3a', '#e0a020', '#2a4a9a'][Math.floor(r() * 4)];
      const k = Math.floor(r() * 4);
      ctx.beginPath();
      if (k === 0) { ctx.moveTo(x - 18, y); ctx.quadraticCurveTo(x, y - 24, x + 18, y); ctx.quadraticCurveTo(x, y + 8, x - 18, y); }
      else if (k === 1) { ctx.arc(x, y, 14, 0, Math.PI * 2); }
      else if (k === 2) { ctx.moveTo(x, y + 16); ctx.bezierCurveTo(x - 26, y - 4, x - 10, y - 22, x, y - 8); ctx.bezierCurveTo(x + 10, y - 22, x + 26, y - 4, x, y + 16); }
      else { ctx.moveTo(x, y - 18); ctx.lineTo(x, y + 14); ctx.moveTo(x - 12, y + 6); ctx.quadraticCurveTo(x, y + 22, x + 12, y + 6); }
      ctx.fill(); ctx.stroke();
    }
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
const Lk = (skin: string, age: string, body: string, hairStyle: string, hairColor: string, top: string, topColor: string, bottom: string | null, bottomColor: string | null, extras: string[] = [], seed = 0): Look =>
  ({ skin, age, body, hairStyle, hairColor, top, topColor, ...(bottom ? { bottom, bottomColor: bottomColor ?? undefined } : {}), extras, seed } as Look);
// The seventeen who talk, in the order of CROWD and invitados.mjs (seated ones wear trousers).
const CROWD_LOOKS: Look[] = [
  Lk('#e8c0a0', 'elderly', 'm', 'short', '#d8d8d8', 'sweater', '#5a4a3a', 'pants', '#3a3028', ['glasses'], 401), // Don Isidro
  Lk('#c48f69', 'young', 'f', 'long', '#2a1a12', 'hoodie', '#8a6ac8', 'jeans', '#24304a', ['earrings'], 402), // Abril
  Lk('#dcae88', 'adult', 'm', 'short', '#3a2416', 'jacket', '#3a3a42', 'jeans', '#24304a', ['beard'], 403), // Ramón
  Lk('#e2b896', 'adult', 'f', 'ponytail', '#6a2a18', 'coat', '#2a6a8a', 'jeans', '#24304a', [], 404), // Lorena
  Lk('#c99468', 'elderly', 'm', 'bald', '#e8e8e8', 'shirt', '#e8e4d8', 'pants', '#2a2a30', ['glasses', 'mustache'], 405), // Don Teodoro
  Lk('#8d5a3c', 'young', 'f', 'braids', '#120d0b', 'uniform', '#e86a20', 'pants', '#2a2a2a', ['cap'], 406), // Wendy
  Lk('#e8c0a0', 'adult', 'm', 'curly', '#3a2416', 'shirt', '#4a7ac8', 'pants', '#2a2a30', [], 407), // Óscar
  Lk('#c48f69', 'adult', 'f', 'bun', '#120d0b', 'scrubs', '#f4f4f0', 'pants', '#f4f4f0', [], 408), // Celia
  Lk('#c99468', 'young', 'm', 'cap', '#120d0b', 'hoodie', '#2a2a2a', 'jeans', '#24304a', [], 409), // Iván
  Lk('#b9825c', 'old', 'f', 'bun', '#c8c8c8', 'apron', '#3a6a8a', 'pants', '#2a2a30', [], 410), // Pepa
  Lk('#e2b896', 'adult', 'm', 'buzz', '#2a1a12', 'tshirt', '#c83a3a', 'jeans', '#24304a', ['beard'], 411), // Héctor
  Lk('#f0d6c0', 'adult', 'm', 'short', '#6a4a2a', 'suit', '#3a3a48', 'pants', '#3a3a48', ['glasses'], 412), // Sergio
  Lk('#a8724e', 'young', 'f', 'afro', '#120d0b', 'tshirt', '#1a1a1a', 'jeans', '#2a2a30', ['earrings'], 413), // Nerea
  Lk('#dcae88', 'young', 'm', 'long', '#1a1210', 'tshirt', '#2a2a2a', 'jeans', '#24304a', ['earrings'], 414), // Rafa
  Lk('#f0d6c0', 'elderly', 'f', 'curly', '#e8e0d8', 'coat', '#5a3a6a', 'pants', '#2a2a30', ['glasses'], 415), // Doña Felisa
  Lk('#c99468', 'young', 'f', 'ponytail', '#3a2416', 'apron', '#1a1a1a', 'pants', '#1a1a1a', [], 416), // Gaby
  Lk('#b9825c', 'adult', 'm', 'short', '#120d0b', 'jacket', '#6a8a3a', 'jeans', '#24304a', [], 417), // Mauro
];
const SATURDAY: Look[] = [
  Lk('#e8c0a0', 'young', 'f', 'bob', '#120d0b', 'jacket', '#1a1a1a', 'jeans', '#2a2a30', ['earrings'], 501),
  Lk('#c48f69', 'young', 'm', 'short', '#1a1210', 'tshirt', '#e8e8e0', 'jeans', '#24304a', ['beard'], 502),
  Lk('#8d5a3c', 'adult', 'f', 'braids', '#120d0b', 'sweater', '#e0a020', 'jeans', '#24304a', ['earrings'], 503),
  Lk('#f0d0b4', 'young', 'm', 'curly', '#6a3a1a', 'shirt', '#3a8a8a', 'pants', '#2a2a30', [], 504),
  Lk('#b9825c', 'adult', 'm', 'buzz', '#2a1a12', 'tshirt', '#2a2a2a', 'jeans', '#24304a', [], 505),
];

// ---------------------------------------------------------------- spots
function buildSpot(id: string, x: number, z: number, y = 0): Spot {
  const group = new THREE.Group();
  group.position.set(x, y + 0.03, z);
  const material = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.98, 1.18, 48), material);
  ring.rotation.x = -Math.PI / 2;
  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.98, 48), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.12, depthWrite: false, toneMapped: false }));
  disc.rotation.x = -Math.PI / 2;
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.11), material);
  gem.position.y = 2.3;
  group.add(ring, disc, gem);
  return { id, group, ring, gem, material };
}

// ---------------------------------------------------------------- the studio
export function buildEstudio(scene: THREE.Scene, opts: { low: boolean; shadows: boolean; real: boolean }): Estudio {
  const real = opts.real;
  const world = new THREE.Group();
  world.name = 'estudio-de-tatuajes';
  scene.add(world);
  const statics = new THREE.Group();
  world.add(statics);
  const keep: THREE.Object3D[] = [];

  // Materials: photographic in realistic mode, plain colours on phones.
  const asphalt = real ? surface('asphalt_02', '#5a5a60') : std('#3a3a40', 0.95);
  const pavement = real ? surface('large_floor_tiles_02', '#b8b0a4') : std('#a8a094', 0.9);
  const cobbles = real ? surface('cobblestone_floor_04', '#a89c8c') : std('#8e8478', 0.95);
  const planks = real ? surface('wood_planks', '#8a6040') : std('#6a4a30', 0.75);
  const tiles = real ? surface('floor_tiles_06', '#e8e4dc') : std('#dcd8ce', 0.6);
  const marble = real ? surface('marble_01', '#d8d4cc') : std('#cfcac0', 0.4);
  const concrete = real ? surface('concrete_floor_02', '#8a8a86') : std('#6e6e6a', 0.9);
  const carpet = real ? surface('dirty_carpet', '#6a3a3a') : std('#5a2e2e', 0.95);
  const wallIn = real ? surface('plastered_wall_04', '#ece6d8') : std('#e6e0d2', 0.9);
  const wallDark = real ? surface('plastered_wall_04', '#3a3634') : std('#34302e', 0.9);
  const wallOut = real ? surface('concrete_wall_008', '#d8d2c4') : std('#cfc8b8', 0.9);
  const brick = real ? surface('red_brick_03', '#b07a62') : std('#9a5a44', 0.9);
  const ceilingMat = real ? surface('ceiling_interior', '#f4f0e8') : std('#f0ece2', 0.95);
  const wood = real ? surface('wood_table_001', '#8a5a3a') : std('#7a4a2a', 0.6);
  const grass = real ? surface('leafy_grass', '#7a9a5a') : std('#5a7a3a', 0.95);
  const metal = std('#8a9098', 0.4, 0.7), dark = std('#2a2c30', 0.7), white = std('#f4f4f0', 0.6), steel = std('#b8bec4', 0.35, 0.6);
  const leather = std('#141416', 0.45), red = std('#a8282a', 0.6), green = std('#2a6a3a', 0.6), gold = std('#d8b060', 0.3, 0.8), brass = std('#b8903a', 0.35, 0.8);
  const black = std('#18181c', 0.5), paper = std('#f2ead4', 0.9), leaf = std('#3a7a3a', 0.9), terracotta = std('#b0603a', 0.8);
  const glass = new THREE.MeshStandardMaterial({ color: '#9ab8c8', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.25, emissive: '#ffcf8a', emissiveIntensity: 0.1, depthWrite: false });
  const mirrorMat = std('#c8d4dc', 0.05, 0.95);
  const lampMat = new THREE.MeshStandardMaterial({ color: '#fff4d8', emissive: '#ffd890', emissiveIntensity: 1.6, roughness: 0.4 });
  const neonRed = new THREE.MeshBasicMaterial({ color: '#ff3a4a', toneMapped: false });
  const litWindow = new THREE.MeshStandardMaterial({ color: '#2a2a20', emissive: '#ffcc70', emissiveIntensity: 0.3, roughness: 0.5 });

  // ------------------------------------------------------------ ground
  const floor = (x0: number, z0: number, x1: number, z1: number, mat: THREE.Material, y = 0.012) => { const m = add(statics, B(x1 - x0, 0.02, z1 - z0), mat, (x0 + x1) / 2, y, (z0 + z1) / 2); m.castShadow = false; return m; };
  floor(STREET.x0, 18.4, STREET.x1, 24.4, asphalt, 0.005);
  floor(STREET.x0, STREET.z0, STREET.x1, 18.4, pavement, 0.02); floor(STREET.x0, 24.4, STREET.x1, STREET.z1, pavement, 0.02);
  for (let x = -2; x <= 2; x += 0.9) floor(x - 0.25, 18.6, x + 0.25, 24.2, std('#ece8e0', 0.8), 0.012);
  floor(WAITING.x0, WAITING.z0, WAITING.x1, WAITING.z1, planks);
  floor(RECEPTION.x0, RECEPTION.z0, RECEPTION.x1, RECEPTION.z1, planks);
  floor(LASER.x0, LASER.z0, LASER.x1, LASER.z1, tiles);
  floor(FLOOR.x0, FLOOR.z0, FLOOR.x1, FLOOR.z1, concrete);
  floor(BACK.x0, BACK.z0, BACK.x1, BACK.z1, tiles);
  floor(BOOTH.x0, BOOTH.z0, BOOTH.x1, BOOTH.z1, marble);
  floor(OFFICE.x0, OFFICE.z0, OFFICE.x1, OFFICE.z1, carpet);
  floor(PATIO.x0, PATIO.z0, PATIO.x1, PATIO.z1, cobbles);
  floor(-13.6, -23.0, -10.4, -20.0, grass, 0.024);
  // One ceiling over the whole studio; the courtyard is open to the sky.
  { const c = add(statics, B(BUILDING.x1 - BUILDING.x0, 0.04, BUILDING.z1 - BUILDING.z0), ceilingMat, 0, 3.4, 0); c.castShadow = false; }
  // Upstairs: the flats of the building, seen from the street and the courtyard.
  add(statics, B(32.4, 6.4, 28.4), wallOut, 0, 3.42 + 3.2, 0);
  for (let x = -13.5; x <= 13.5; x += 3) for (const y of [4.6, 7.6]) {
    add(statics, B(1.4, 1.4, 0.04), litWindow, x, y, 14.23).castShadow = false;
    add(statics, B(1.4, 1.4, 0.04), litWindow, x, y, -14.23).castShadow = false;
  }
  // Ceiling lamps: warm pendants in the front, bright panels over the stations.
  for (const [x, z] of [[-12, 9], [-6, 9], [3, 9], [12, 9], [-11.5, -6], [12, 0], [12, -10]]) { const s = add(statics, C(0.25, 0.32, 0.18, 12), lampMat, x, 3.28, z); s.castShadow = false; }
  for (const z of [-11, -6, -1]) for (const x of [-4, 4]) { const s = add(statics, B(1.6, 0.04, 0.5), lampMat, x, 3.36, z); s.castShadow = false; }

  // ------------------------------------------------------------ walls
  for (const seg of WALLS as [number, number, number, number, string][]) {
    const [x0, z0, x1, z1, kind] = seg;
    const len = Math.hypot(x1 - x0, z1 - z0), mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
    const ang = x0 === x1 ? 0 : Math.PI / 2;
    const piece = (y0: number, y1: number, m: THREE.Material, t = 0.25) => add(statics, B(t, y1 - y0, len), m, mx, (y0 + y1) / 2, mz, ang);
    if (kind === 'glass') {
      // The shopfront: a low black base, the big pane with the gold letters, the lintel.
      piece(0, 0.5, black); piece(2.7, 3.4, black);
      const pane = piece(0.5, 2.7, glass, 0.05); pane.castShadow = false;
      const n = Math.max(1, Math.round(len / 3));
      for (let k = 0; k <= n; k++) { const t = k / n; add(statics, B(0.1, 2.2, 0.1), black, x0 + (x1 - x0) * t, 1.6, z0 + (z1 - z0) * t); }
    } else if (kind === 'facade') {
      // The houses across the street and round the courtyard: brick and windows.
      piece(0, 9, brick, 0.3);
      const rr = random(Math.round(Math.abs(mx * 7 + mz * 3)) + 5);
      const n = Math.floor(len / 3.2);
      for (let k = 0; k < n; k++) for (const y of [4.4, 7.2]) {
        const t = (k + 0.5) / n, wx = x0 + (x1 - x0) * t, wz = z0 + (z1 - z0) * t;
        const lit = rr() > 0.5;
        const off = x0 === x1 ? [x0 > 0 ? -0.17 : 0.17, 0] : [0, z0 > 0 ? -0.17 : 0.17];
        const m = add(statics, B(x0 === x1 ? 0.04 : 1.1, 1.3, x0 === x1 ? 1.1 : 0.04), lit ? litWindow : std('#1c2026', 0.4), wx + off[0], y, wz + off[1]);
        m.castShadow = false;
      }
    } else {
      // Inside, the tattoo floor has dark walls; the rest are plastered in cream.
      const onFloor = (mz < 4 && mz > -14 && mx > -8.2 && mx < 8.2) || mz === -14;
      piece(0, 3.4, mz === -14 || x0 === 16 || x0 === -16 ? wallOut : onFloor ? wallDark : wallIn);
    }
  }
  // Labels over the doors; the big name over the shopfront.
  const labelMat = (text: string, out?: boolean) => new THREE.MeshBasicMaterial({ map: out ? sign(text, '#101010', '#e8c060', 1024, 160) : sign(text), toneMapped: false, side: THREE.DoubleSide });
  for (const d of DOORS as { x: number; z: number; w: number; label: string; out?: boolean }[]) {
    const along = (WALLS as [number, number, number, number, string][]).some(w => w[0] === w[2] && Math.abs(w[0] - d.x) < 0.01);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(Math.max(1.0, d.label.length * 0.1), 0.24), labelMat(d.label, d.out));
    if (along) { m.position.set(d.x, 2.5, d.z); m.rotation.y = Math.PI / 2; }
    else m.position.set(d.x, d.out ? 3.05 : 2.5, d.z + (d.out ? 0.16 : 0));
    if (d.out) m.scale.set(3.2, 2.4, 1);
    world.add(m); keep.push(m);
  }
  // The red neon in the window: «TATTOO · desde 1991».
  const neon = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.5), new THREE.MeshBasicMaterial({ map: sign('TATTOO · 1991', '#000000', '#ff4a5a', 512, 116, 'Arial, sans-serif'), transparent: true, toneMapped: false }));
  neon.position.set(-8, 1.9, 13.8); world.add(neon); keep.push(neon);

  // ------------------------------------------------------------ furniture
  const anim = { neon: [neon] as THREE.Object3D[], leaves: [] as THREE.Object3D[], bulbs: [] as THREE.Mesh[], dog: [] as THREE.Object3D[] };
  for (const item of FURNITURE as { type: string; x: number; z: number; w: number; d: number; rot?: number; tint?: string }[]) {
    const f = footprint(item), w = f.x1 - f.x0, d = f.z1 - f.z0;
    const g = new THREE.Group(); g.position.set(item.x, 0, item.z); statics.add(g);
    const face = ((item.rot ?? 0) * Math.PI) / 2;
    switch (item.type) {
      case 'streetlamp': add(g, C(0.07, 0.1, 4.2, 8), dark, 0, 2.1); add(g, B(0.6, 0.12, 0.3), dark, 0.25, 4.2, 0); add(g, B(0.4, 0.06, 0.22), lampMat, 0.3, 4.12, 0).castShadow = false; break;
      case 'bench': g.rotation.y = face; add(g, B(item.w, 0.06, item.d), wood, 0, 0.45); add(g, B(item.w, 0.4, 0.05), wood, 0, 0.7, -item.d / 2 + 0.03); for (const a of [-1, 1]) add(g, B(0.06, 0.44, item.d), metal, a * (item.w / 2 - 0.1), 0.22, 0); break;
      case 'aframe': { const p = add(g, B(0.6, 1.0, 0.04), black, 0, 0.5, 0.12); p.rotation.x = -0.22; const q = add(g, B(0.6, 1.0, 0.04), black, 0, 0.5, -0.12); q.rotation.x = 0.22; const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ map: sign('HOY · FLASH', '#141414', '#f4ead0', 256, 256), toneMapped: false })); m.position.set(0, 0.55, 0.25); m.rotation.x = -0.22; g.add(m); keep.push(m); break; }
      case 'planter': add(g, B(w, 0.5, d), terracotta, 0, 0.25); add(g, B(w - 0.1, 0.3, d - 0.1), leaf, 0, 0.62); break;
      case 'car': {
        const paint = std(item.tint ?? '#8a2a2a', 0.35, 0.3);
        add(g, B(w, 0.7, d), paint, 0, 0.55); add(g, B(w * 0.55, 0.55, d - 0.12), paint, -0.1, 1.15); add(g, B(w * 0.53, 0.42, d - 0.08), std('#1a2430', 0.15, 0.3), -0.1, 1.15);
        for (const a of [-1, 1]) for (const b of [-1, 1]) add(g, C(0.32, 0.32, 0.2, 12), black, a * (w / 2 - 0.8), 0.32, b * (d / 2 - 0.05)).rotation.x = Math.PI / 2;
        break;
      }
      case 'bikerack': for (let k = -1; k <= 1; k++) { const t = add(g, new THREE.TorusGeometry(0.35, 0.03, 6, 16, Math.PI), steel, 0, 0.05, k * 0.5); t.rotation.y = Math.PI / 2; } break;
      case 'bin': add(g, C(w / 2, w / 2 - 0.05, 0.9, 12), green, 0, 0.45); break;
      case 'portal': add(g, B(w, 2.4, 0.06), wood, 0, 1.2); add(g, B(0.2, 0.3, 0.02), brass, 0.4, 1.3, 0.04); break;
      case 'dog': {
        // Tango waits on the doormat: a grey-muzzled mutt lying down.
        const fur = std('#8a6a4a', 1), muzzle = std('#cfc6b8', 1);
        const body = add(g, new THREE.SphereGeometry(0.2, 12, 8), fur, 0, 0.18, 0); body.scale.set(1, 0.8, 1.9);
        const head = add(g, new THREE.SphereGeometry(0.12, 10, 8), fur, 0, 0.26, 0.38); anim.dog.push(head);
        add(g, new THREE.SphereGeometry(0.06, 8, 6), muzzle, 0, 0.23, 0.48);
        add(g, B(0.5, 0.01, 0.8), std('#6a4a2a', 1), 0, 0.005, 0.05).castShadow = false;
        break;
      }
      case 'cafe': {
        add(g, B(w, 3.0, 0.1), std('#2a3a2a', 0.6), 0, 1.5);
        const front = add(g, B(w - 1.2, 2.0, 0.04), glass, 0, 1.2, -0.08); front.castShadow = false;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 0.55), new THREE.MeshBasicMaterial({ map: sign('CAFÉ BRÚJULA', '#22382a', '#f4ead0', 1024, 140), toneMapped: false }));
        m.position.set(0, 2.6, -0.1); m.rotation.y = Math.PI; g.add(m); keep.push(m);
        break;
      }
      case 'awning': { const a = add(g, B(w, 0.06, d), std('#2a5a3a', 0.8), 0, 2.6, 0); a.rotation.x = -0.18; a.castShadow = false; break; }
      case 'table': add(g, C(w / 2, w / 2, 0.04, 16), wood, 0, 0.74); add(g, C(0.04, 0.04, 0.72, 8), metal, 0, 0.36); add(g, C(0.25, 0.25, 0.03, 12), metal, 0, 0.02); break;
      case 'patiotable': add(g, B(w, 0.05, d), wood, 0, 0.74); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, B(0.05, 0.72, 0.05), metal, a * (w / 2 - 0.06), 0.36, b * (d / 2 - 0.06)); break;
      case 'chair': g.rotation.y = face; add(g, B(0.46, 0.06, 0.46), dark, 0, 0.45); add(g, B(0.46, 0.5, 0.06), dark, 0, 0.72, -0.2); for (const [a, b] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) add(g, B(0.04, 0.44, 0.04), metal, a, 0.22, b); break;
      case 'sofa': {
        // Black leather: the seat is low and the back sits behind it, so whoever sits on the front edge stays clear.
        g.rotation.y = face;
        add(g, B(item.w, 0.22, item.d - 0.2), leather, 0, 0.3, 0.1);
        add(g, B(item.w, 0.7, 0.2), leather, 0, 0.45, -item.d / 2 + 0.1);
        for (const a of [-1, 1]) add(g, B(0.16, 0.55, item.d), leather, a * (item.w / 2 - 0.08), 0.32, 0);
        add(g, B(item.w - 0.1, 0.1, item.d - 0.3), dark, 0, 0.1, 0.05);
        break;
      }
      case 'coffeetable': add(g, B(w, 0.06, d), wood, 0, 0.42); add(g, B(w - 0.2, 0.36, d - 0.2), dark, 0, 0.2); for (let k = 0; k < 3; k++) add(g, B(0.3, 0.04, 0.22), [red, green, black][k], -0.4 + k * 0.4, 0.47, 0).castShadow = false; break;
      case 'plant': add(g, C(0.22, 0.18, 0.4, 10), terracotta, 0, 0.2); add(g, new THREE.SphereGeometry(0.38, 10, 8), leaf, 0, 0.85); anim.leaves.push(g.children[g.children.length - 1]); break;
      case 'flashwall': {
        // Framed sheets of flash, two rows, on a wall that faces +z (south).
        const n = Math.max(1, Math.floor(w / 0.9));
        for (let k = 0; k < n; k++) for (let row = 0; row < 2; row++) {
          const at = -w / 2 + 0.45 + k * 0.9;
          add(g, B(0.84, 0.54, 0.02), black, at, 1.3 + row * 0.62, 0.0).castShadow = false;
          const m = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.5), new THREE.MeshStandardMaterial({ map: flashTexture(k * 7 + row * 31 + Math.round(item.x)), roughness: 0.8 }));
          m.position.set(at, 1.3 + row * 0.62, 0.02);
          g.add(m); keep.push(m);
        }
        break;
      }
      case 'bigmirror': add(g, B(w, 2.0, 0.06), gold, 0, 1.2, 0); add(g, B(w - 0.12, 1.88, 0.02), mirrorMat, 0, 1.2, 0.04).castShadow = false; break;
      case 'watercooler': add(g, B(0.36, 1.0, 0.36), white, 0, 0.5); add(g, C(0.15, 0.15, 0.4, 12), std('#7ab8e8', 0.1, 0, { transparent: true, opacity: 0.6 }), 0, 1.2); break;
      case 'bookrack': add(g, B(w, 1.1, d), wood, 0, 0.55); for (let k = 0; k < 5; k++) add(g, B(0.18, 0.28, 0.02), [red, green, black, gold, steel][k], -0.44 + k * 0.22, 0.9, d / 2 + 0.01).castShadow = false; break;
      case 'counter': {
        // Black front with a gold line, wooden top, the till and the appointment book.
        add(g, B(w, 1.0, d), black, 0, 0.5); add(g, B(w + 0.1, 0.06, d + 0.12), wood, 0, 1.03);
        add(g, B(w, 0.04, 0.01), gold, 0, 0.8, d / 2 + 0.01).castShadow = false;
        add(g, B(0.4, 0.25, 0.3), dark, 1.6, 1.18, 0); add(g, B(0.5, 0.04, 0.36), std('#5a1a1a', 0.7), -0.8, 1.08, 0).castShadow = false;
        add(g, B(0.35, 0.02, 0.3), paper, -0.8, 1.11, 0).castShadow = false;
        break;
      }
      case 'vitrina': add(g, B(w, 0.85, d), black, 0, 0.43); { const top = add(g, B(w, 0.18, d), glass, 0, 0.94); top.castShadow = false; } for (let k = 0; k < 6; k++) add(g, new THREE.TorusGeometry(0.03, 0.008, 6, 12), gold, -0.5 + k * 0.2, 0.88, 0).rotation.x = Math.PI / 2; break;
      case 'shelf': add(g, B(w, 2.0, d), wood, 0, 1.0); for (let k = 0; k < 8; k++) add(g, C(0.05, 0.05, 0.16, 8), [white, steel, green][k % 3], -w / 2 - 0.02, 0.6 + (k % 4) * 0.4, -0.9 + Math.floor(k / 4) * 1.6).castShadow = false; break;
      case 'bed': add(g, B(w, 0.12, d), leather, 0, 0.72); add(g, B(w - 0.1, 0.62, 0.1), steel, 0, 0.33, 0); for (const a of [-1, 1]) add(g, B(0.08, 0.62, d - 0.2), steel, a * (w / 2 - 0.15), 0.33, 0); add(g, B(0.4, 0.1, d - 0.1), white, -w / 2 + 0.25, 0.82, 0).castShadow = false; break;
      case 'lasercart': add(g, B(w, 0.9, d), white, 0, 0.45); add(g, B(0.4, 0.3, 0.05), dark, 0, 1.1, 0); { const arm = add(g, C(0.03, 0.03, 0.8, 6), steel, 0.1, 1.2, 0); arm.rotation.z = 0.6; } break;
      case 'cabinet': add(g, B(w, 1.4, d), white, 0, 0.7); for (let k = 0; k < 3; k++) add(g, B(0.02, 0.06, 0.3), dark, -w / 2 - 0.01, 0.3 + k * 0.45, 0); break;
      case 'inkchair': {
        // The tattoo chair: black upholstered seat on a steel column, a reclined back and an arm rest.
        g.rotation.y = face;
        add(g, C(0.22, 0.28, 0.06, 14), steel, 0, 0.03); add(g, C(0.05, 0.05, 0.36, 8), steel, 0, 0.21);
        add(g, B(0.56, 0.1, 0.5), leather, 0, 0.43, -0.03);
        const back = add(g, B(0.56, 0.8, 0.1), leather, 0, 0.82, -0.32); back.rotation.x = -0.25;
        add(g, B(0.12, 0.06, 0.5), leather, 0.36, 0.66, 0.0);
        break;
      }
      case 'trolley': add(g, B(w, 0.04, d), steel, 0, 0.88); add(g, B(w, 0.04, d), steel, 0, 0.45); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, C(0.015, 0.015, 0.88, 6), steel, a * (w / 2 - 0.03), 0.44, b * (d / 2 - 0.03)); for (let k = 0; k < 6; k++) add(g, C(0.02, 0.02, 0.07, 6), [red, black, green, gold, std('#2a4a9a', 0.5), white][k], -0.16 + k * 0.065, 0.94, 0).castShadow = false; break;
      case 'armlamp': add(g, C(0.15, 0.15, 0.04, 12), dark, 0, 0.02); add(g, C(0.02, 0.02, 1.4, 6), steel, 0, 0.72); { const a = add(g, C(0.02, 0.02, 0.6, 6), steel, 0.2, 1.5, 0); a.rotation.z = -1.1; } add(g, C(0.18, 0.1, 0.08, 14), white, 0.45, 1.55, 0); add(g, C(0.16, 0.16, 0.01, 14), lampMat, 0.45, 1.5, 0).castShadow = false; break;
      case 'mirror': add(g, B(0.04, 1.4, item.d), mirrorMat, 0, 1.5, 0).castShadow = false; break;
      case 'partition': add(g, B(w, 2.0, d), wood, 0, 1.0); break;
      case 'worktop': add(g, B(w, 0.95, d), white, 0, 0.48); add(g, B(w + 0.04, 0.04, d + 0.04), steel, 0, 0.97); add(g, B(0.45, 0.35, 0.4), steel, 0, 1.17, 1.4); add(g, B(0.3, 0.2, 0.3), white, 0, 1.09, -1.6); break;
      case 'inkshelf': add(g, B(w, 2.0, d), wood, 0, 1.0); for (let row = 0; row < 4; row++) for (let k = 0; k < 12; k++) add(g, C(0.035, 0.035, 0.14, 6), [red, black, green, gold, std('#2a4a9a', 0.5), white, std('#8a3ac8', 0.5)][(k + row) % 7], -w / 2 + 0.25 + k * 0.3, 0.45 + row * 0.42, d / 2 + 0.04).castShadow = false; break;
      case 'sink': add(g, B(w, 0.9, d), white, 0, 0.45); add(g, B(w - 0.1, 0.06, d - 0.2), steel, 0, 0.9); add(g, C(0.02, 0.02, 0.3, 6), steel, -0.2, 1.05, 0); break;
      case 'fridge': add(g, B(w, 1.0, d), white, 0, 0.5); add(g, B(w - 0.08, 0.6, 0.02), std('#9ab8c8', 0.1, 0, { transparent: true, opacity: 0.5 }), 0, 0.55, -d / 2 - 0.01).castShadow = false; break;
      case 'drafttable': add(g, B(w, 0.04, d), wood, 0, 0.92).rotation.x = -0.18; for (const a of [-1, 1]) add(g, B(0.05, 0.9, d - 0.1), dark, a * (w / 2 - 0.06), 0.45, 0); add(g, B(0.6, 0.01, 0.45), paper, 0, 0.95, 0).rotation.x = -0.18; break;
      case 'desk': add(g, B(w, 0.05, d), wood, 0, 0.74); add(g, B(0.05, 0.72, d - 0.1), wood, -w / 2 + 0.05, 0.36, 0); add(g, B(0.05, 0.72, d - 0.1), wood, w / 2 - 0.05, 0.36, 0); add(g, B(0.4, 0.06, 0.3), paper, 0.2, 0.79, 0).castShadow = false; add(g, B(0.3, 0.04, 0.4), std('#5a1a1a', 0.7), -0.4, 0.78, 0).castShadow = false; break;
      case 'glasscase': {
        // La Vieja: the 1991 coil machine, on a velvet stand behind glass.
        add(g, B(w, 0.9, d), wood, 0, 0.45);
        add(g, B(w - 0.1, 0.04, d - 0.1), std('#5a1a2a', 1), 0, 0.92);
        const box = add(g, B(w, 0.6, d), glass, 0, 1.22); box.castShadow = false;
        const vieja = new THREE.Group(); vieja.position.set(0, 1.02, 0); g.add(vieja);
        add(vieja, B(0.04, 0.14, 0.16), std('#2a2a2e', 0.3, 0.8), 0, 0.07, 0);
        for (const a of [-1, 1]) add(vieja, C(0.03, 0.03, 0.09, 10), brass, 0, 0.06, a * 0.04).rotation.x = Math.PI / 2;
        add(vieja, C(0.008, 0.008, 0.18, 6), steel, 0, 0.03, 0.14).rotation.x = Math.PI / 2;
        break;
      }
      case 'bookshelf': add(g, B(w, 2.0, d), wood, 0, 1.0); for (let row = 0; row < 4; row++) for (let k = 0; k < 9; k++) add(g, B(0.2, 0.3, 0.02), [red, green, black, gold, steel, paper][(k + row) % 6], -w / 2 + 0.2 + k * 0.25, 0.4 + row * 0.45, d / 2 + 0.01).castShadow = false; break;
      case 'lemontree': {
        add(g, C(0.45, 0.5, 0.45, 14), terracotta, 0, 0.22); add(g, C(0.07, 0.1, 1.6, 8), std('#5a3a22', 0.9), 0, 1.2);
        const crown = new THREE.Group(); crown.position.set(0, 2.3, 0); g.add(crown); anim.leaves.push(crown);
        for (const [x, y, z, r] of [[0, 0, 0, 0.8], [0.5, -0.2, 0.2, 0.55], [-0.45, -0.1, -0.2, 0.6], [0.1, 0.35, -0.3, 0.5]]) add(crown, new THREE.SphereGeometry(r, 10, 8), leaf, x, y, z);
        for (let k = 0; k < 12; k++) add(crown, new THREE.SphereGeometry(0.07, 6, 5), std('#f0d030', 0.6), Math.sin(k * 1.7) * 0.75, Math.cos(k * 2.3) * 0.4 - 0.1, Math.cos(k * 1.7) * 0.6).castShadow = false;
        break;
      }
      case 'pot': add(g, C(w / 2, w / 2 - 0.1, 0.55, 12), terracotta, 0, 0.28); add(g, new THREE.SphereGeometry(w / 2, 10, 8), leaf, 0, 0.75); break;
      case 'bike': { for (const b of [-0.55, 0.55]) add(g, new THREE.TorusGeometry(0.32, 0.025, 6, 20), black, 0, 0.33, b).rotation.y = Math.PI / 2; const frame = add(g, C(0.02, 0.02, 1.1, 6), red, 0, 0.6, 0); frame.rotation.x = Math.PI / 2; add(g, C(0.02, 0.02, 0.5, 6), red, 0, 0.75, -0.3); break; }
      case 'lights': {
        // Bulbs strung across the courtyard, between two poles.
        for (let k = 0; k < 18; k++) { const b = add(g, new THREE.SphereGeometry(0.07, 6, 5), lampMat, -14 + k * (28 / 17), 3.0 - Math.sin((k / 17) * Math.PI) * 0.5, (k % 2) * 0.2); b.castShadow = false; anim.bulbs.push(b); keep.push(b); }
        for (const x of [-14.6, 14.6]) add(g, C(0.04, 0.04, 3.1, 6), metal, x, 1.55, 0);
        break;
      }
      default: add(g, B(w, 0.8, d), dark, 0, 0.4);
    }
  }

  // ------------------------------------------------------------ lights
  const lamps: THREE.PointLight[] = [];
  const lampSpots: [number, number, number, string, number, number][] = [
    [-9, 3.0, 9, '#ffe2b8', 5, 13], [3, 3.0, 9, '#ffe8c8', 5, 12], [12, 3.0, 9, '#f4f8ff', 3, 8],
    [-4, 3.1, -6, '#fff4e8', 5, 12], [4, 3.1, -6, '#fff4e8', 5, 12], [-12, 3.0, -5, '#f0f4ff', 3, 9], [12, 3.0, -1, '#ffe8d0', 3, 8], [12, 3.0, -10, '#ffd8a0', 3, 8],
    [-6, 3.6, -19, '#ffd890', 4, 14], [6, 3.6, -19, '#ffd890', 4, 14], [-9, 4.2, 17.6, '#ffc880', 4, 12], [9, 4.2, 17.6, '#ffc880', 4, 12], [-6, 2.6, 25.8, '#ffd8a0', 3, 9],
  ];
  for (const [x, y, z, color, intensity, range] of lampSpots) {
    if (opts.low && intensity < 4) continue;
    const l = new THREE.PointLight(color, intensity, range, 1.6);
    l.position.set(x, y, z); l.userData.base = intensity; l.userData.outdoor = z > 14 || z < -14; world.add(l); lamps.push(l);
  }
  const sunLight = new THREE.DirectionalLight('#fff2dc', 1.6);
  sunLight.position.set(18, 30, 10); sunLight.target.position.set(0, 0, 0); world.add(sunLight, sunLight.target);

  if (real) fitSurfaces(world);
  batchStatic(statics, keep);

  // ------------------------------------------------------------ people
  const npcs: Npc[] = [];
  for (const s of SCENES as { id: string; npc: { x: number; z: number; heading: number; seat?: boolean; y?: number }; pose: string; mood: string; look: Look; extras?: { x: number; z: number; heading: number; pose: string; mood: string; look: Look; seat?: boolean }[] }[]) {
    const people = [{ ...s.npc, pose: s.pose, mood: s.mood, look: s.look, main: true }, ...(s.extras ?? []).map(e => ({ ...e, main: false }))];
    for (const p of people) {
      const anyP = p as typeof p & { seat?: boolean; y?: number };
      const person = makePerson(p.look, p.pose, { seat: anyP.seat, mood: p.mood });
      person.root.position.set(p.x, anyP.y ?? 0, p.z); person.root.rotation.y = p.heading;
      world.add(person.root);
      npcs.push({ person, scene: s.id, main: p.main, x: p.x, z: p.z, y: anyP.y ?? 0, heading: p.heading, baseMood: p.mood ?? 'neutral', seated: Boolean(anyP.seat) || p.pose === 'sit', body: p.look.body, seed: npcs.length * 31 + 7 });
    }
  }
  const crowd = (list: typeof CROWD, talk: boolean) => list.forEach((c, i) => {
    const any = c as typeof c & { seat?: boolean; y?: number; mood?: string };
    const look = talk ? CROWD_LOOKS[i] : SATURDAY[i % SATURDAY.length];
    const person = makePerson(look, c.pose, { seat: any.seat, mood: any.mood });
    person.root.position.set(c.x, any.y ?? 0, c.z); person.root.rotation.y = c.heading;
    world.add(person.root);
    npcs.push({ person, x: c.x, z: c.z, y: any.y ?? 0, heading: c.heading, baseMood: any.mood ?? 'neutral', seated: Boolean(any.seat), talk: talk ? String(i) : undefined, key: talk ? undefined : `sabado-${i}`, body: look.body, seed: (talk ? 300 : 500) + i });
  });
  crowd(CROWD, true);
  crowd(FILLERS, false);
  const movers: Mover[] = [];
  WALKERS.forEach((walker, i) => {
    const person = makePerson(walker.look as Look, 'stand', {});
    world.add(person.root);
    movers.push({ walker, person, offset: i * 13.7, x: walker.path[0][0], z: walker.path[0][1], body: (walker.look as Look).body, seed: 900 + i * 3, key: `paseo-${i}` });
  });

  const spots = (SCENES as { id: string; spot: { x: number; z: number } }[]).map(s => { const spot = buildSpot(s.id, s.spot.x, s.spot.z); world.add(spot.group); return spot; });

  // ------------------------------------------------------------ sky
  const stars = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: '#ffffff', size: 1.3, sizeAttenuation: false, transparent: true, opacity: 0, fog: false }));
  { const sr = random(5); const pos: number[] = []; for (let k = 0; k < 400; k++) { const a = sr() * Math.PI * 2, e = 0.25 + sr() * 1.2; pos.push(Math.cos(a) * Math.cos(e) * 400, Math.sin(e) * 400, Math.sin(a) * Math.cos(e) * 400); } stars.geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); }
  stars.frustumCulled = false; scene.add(stars);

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
  const sky = new THREE.Color(), c1 = new THREE.Color(), c2 = new THREE.Color();
  function skyColor() {
    if (k <= 1) return sky.copy(c1.set('#9cc4e4')).lerp(c2.set('#f0a070'), k);
    return sky.copy(c1.set('#f0a070')).lerp(c2.set('#101626'), Math.min(1, (k - 1) * 1.2));
  }
  function applyDay() {
    const s = skyColor();
    if (scene.background instanceof THREE.Color) scene.background.copy(s); else scene.background = s.clone();
    if (scene.fog) { const fog = scene.fog as THREE.Fog; fog.color.copy(s); fog.near = 40; fog.far = 220; }
    (stars.material as THREE.PointsMaterial).opacity = k > 1.3 ? Math.min(0.8, (k - 1.3) * 1.6) : 0;
    sunLight.intensity = k <= 1 ? 1.6 - k * 0.9 : Math.max(0, 0.7 - (k - 1) * 0.7);
    sunLight.color.set(k < 0.6 ? '#fff2dc' : '#ffb07a');
    sunLight.position.set(18, 30 - Math.min(1.4, k) * 18, 10);
    litWindow.emissiveIntensity = k < 0.8 ? 0.15 : 0.15 + Math.min(1, k - 0.8) * 0.8;
    for (const l of lamps) if (l.userData.outdoor) l.intensity = (l.userData.base as number) * (k < 0.8 ? 0.15 : Math.min(1, 0.15 + (k - 0.8)));
  }
  applyDay();
  function setDay(phase: number) { k = Math.max(0, Math.min(2, phase)); applyDay(); }

  function bodies(): Body[] {
    const out: Body[] = [];
    for (const n of npcs) out.push({ x: n.x, z: n.z, who: n });
    for (const m of movers) out.push({ x: m.x, z: m.z, who: m });
    return out;
  }

  const wp = new THREE.Vector3();
  const far = opts.low ? 26 : 40;
  let farTick = 0;
  function animate(t: number, dt: number, px: number, pz: number) {
    clockNow = t;
    for (const spot of spots) {
      spot.gem.position.y = 2.3 + Math.sin(t * 2 + spot.group.position.x) * 0.12;
      spot.gem.rotation.y += dt * 1.5;
      spot.ring.scale.setScalar(1 + Math.sin(t * 3) * 0.03);
    }
    // The neon flickers now and then; the lemon tree and the bulbs move in the breeze; Tango lifts his head.
    const on = Math.sin(t * 7.3) > -0.92 || Math.sin(t * 0.9) > 0;
    for (const n of anim.neon) n.visible = on;
    for (const l of anim.leaves) l.rotation.z = Math.sin(t * 0.8 + l.position.x) * 0.03;
    for (const b of anim.bulbs) b.position.y = 3.0 - Math.sin(((b.position.x + 14) / 28) * Math.PI) * 0.5 + Math.sin(t * 1.2 + b.position.x) * 0.03;
    for (const h of anim.dog) h.rotation.x = Math.sin(t * 0.5) > 0.7 ? -0.3 : 0;
    // People who walk.
    for (const m of movers) {
      const at = walkerAt(m.walker, t + m.offset);
      m.x = at.x; m.z = at.z; m.moving = at.moving; m.heading = at.heading;
      m.person.root.position.set(at.x, 0, at.z);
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
      const pool = [...npcs.filter(n => !n.main), ...movers].filter(n => { const d = Math.hypot(n.x - px, n.z - pz); return d > 1.5 && d < 11; });
      if (pool.length && bubbles.length < 2) {
        const npc = pool[Math.floor(Math.random() * pool.length)];
        if (!bubbles.some(b => b.npc === npc)) say(npc, CHATTER[Math.floor(Math.random() * CHATTER.length)]);
      }
    }
  }

  return { npcs, movers, spots, animate, setSceneMood, setDay, bodies, say };
}
