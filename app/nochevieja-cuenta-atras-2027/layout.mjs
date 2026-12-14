// Nochevieja: la cuenta atrás a 2027 · Monteclaro as plain data, on two
// floors. Down in the street ('calle'): the Plaza del Reloj with the Torre del
// Reloj (1866) in the middle, the fruit shop of Félix on the corner of the
// calle de la Luna, the doorway of the edificio Aurora, the ambulance on duty,
// the fountain, and the corner of the calle del Olmo where the año viejo
// waits; behind the crowd barrier, the city packs the square. Up on the roof
// ('azotea', 24 metres above the street): the neighbours' party, with the
// stage, the DJ booth, the bar, the gift table, the flowerpots, the washing
// lines (the wall of wishes), the water tank, the laundry shed, the long
// table and the stair hut. The stairs of the portal and of the hut take you
// from one floor to the other (LIFTS). Units are metres: x grows to the east,
// z grows to the south, y is up; a heading of 0 faces +z. On the roof y is
// measured from the roof surface; the renderer lifts it by ROOF_Y. The
// renderer (nochevieja3d.ts, World3D.tsx) only draws what is here, so
// movement, the circles and «nobody inside an object» are tested without WebGL.
import { STORY } from './story.mjs';

export const WALL = 0.3;
export const FLOORS = ['calle', 'azotea'];
export const ROOF_Y = 24;
export const FLOOR_NAMES = { calle: 'La plaza y la calle', azotea: 'La azotea del edificio Aurora' };

const STREET_BOUNDS = { minX: -43.5, maxX: 43.5, minZ: -40.5, maxZ: 39.5 };
const ROOF_BOUNDS = { minX: -13.6, maxX: 13.6, minZ: 6.4, maxZ: 29.6 };
export const BOUNDS = STREET_BOUNDS;
export const boundsFor = (floor = 'calle') => (floor === 'azotea' ? ROOF_BOUNDS : STREET_BOUNDS);

// You arrive in the square at nine at night, facing the stopped clock.
export const SPAWN = { x: 0, z: -14, heading: Math.PI, floor: 'calle' };

// ------------------------------------------------------------------ areas
export const AURORA = { x0: -14, x1: 14, z0: 6, z1: 30 };
export const WEST_BLOCK = { x0: -44, x1: -24, z0: 6, z1: 40 };
export const EAST_BLOCK = { x0: 24, x1: 44, z0: 6, z1: 40 };
export const TOWER = { x0: -4.5, x1: 4.5, z0: -34.5, z1: -25.5 };
export const FOUNTAIN = { x0: -22.5, x1: -17.5, z0: -16.5, z1: -11.5 };
export const PLAZA = { x0: -44, x1: 44, z0: -41, z1: 6 };
export const STAGE = { x0: -5, x1: 5, z0: 6.6, z1: 9.6, top: 0.5 };
export const SHED = { x0: -13.6, x1: -10, z0: 6.4, z1: 10.4 };
export const HUT = { x0: 9, x1: 13.6, z0: 26, z1: 29.6 };
export const TANK = { x0: 10, x1: 13.6, z0: 14, z1: 17.6 };
// The crowd of the city stands behind the barrier, north of the tower.
export const BARRIER_Z = -41;

const inside = (r, x, z) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1;
// How high the camera may rise: under the roof of the laundry shed it stays
// low; anywhere else the night sky is open.
export function ceilingAt(x, z, floor = 'calle') {
  if (floor === 'azotea' && inside(SHED, x, z)) return 2.3;
  return 30;
}
export const jumpSpeedFor = (x, z, floor = 'calle') => (ceilingAt(x, z, floor) < 4 ? 5.4 : 7.6);

// ------------------------------------------------------------------ sectors
const S = (floor, id, name, x0, z0, x1, z1, sound) => ({ floor, id, name, x0, z0, x1, z1, sound });
export const SECTORS = [
  S('calle', 'torre', 'La puerta de la Torre del Reloj', -8, -36, 8, -20, 'square'),
  S('calle', 'fruteria', 'La frutería de Félix', 24, -2, 36, 6, 'street'),
  S('calle', 'portal', 'El portal del edificio Aurora', -8, -2, 8, 6, 'street'),
  S('calle', 'luna', 'La calle de la Luna', 14, 6, 24, 30, 'street'),
  S('calle', 'ambulancia', 'La ambulancia de la plaza', 18, -16, 30, -4, 'square'),
  S('calle', 'olmo', 'La esquina de la calle del Olmo', -24, 28, -14, 40, 'street'),
  S('calle', 'sereno', 'La calle del Sereno', -24, 30, 24, 40, 'street'),
  S('calle', 'olmo-calle', 'La calle del Olmo', -24, 6, -14, 30, 'street'),
  S('calle', 'plaza', 'La Plaza del Reloj', -44, -41, 44, 6, 'square'),
  S('azotea', 'escenario', 'El escenario de la azotea', -5.5, 6.4, 5.5, 13.5, 'party'),
  S('azotea', 'dj', 'La cabina del DJ', 5.5, 6.4, 10, 13, 'party'),
  S('azotea', 'norte', 'La esquina del norte', 10, 6.4, 13.6, 13, 'roof'),
  S('azotea', 'lavadora', 'El cuarto de la lavadora', -13.6, 6.4, -10, 10.4, 'room'),
  S('azotea', 'baranda', 'La baranda de la plaza', -10, 6.4, -5.5, 12, 'roof'),
  S('azotea', 'barra', 'La barra de la azotea', -13.6, 12, -7, 18, 'party'),
  S('azotea', 'regalos', 'La mesa de los regalos', -10, 18, -5, 23, 'party'),
  S('azotea', 'macetas', 'El rincón de las macetas', -13.6, 23, -8.5, 29.6, 'roof'),
  S('azotea', 'muro', 'El muro de los deseos', -4, 14, 5, 21, 'party'),
  S('azotea', 'deposito', 'El depósito de agua', 5, 13, 13.6, 19, 'roof'),
  S('azotea', 'mesa', 'La mesa larga', -4, 21, 5.5, 29.6, 'party'),
  S('azotea', 'puerta', 'La puerta de la azotea', 5.5, 19, 13.6, 29.6, 'roof'),
  S('azotea', 'azotea', 'La azotea del edificio Aurora', -13.6, 6.4, 13.6, 29.6, 'party'),
];
export const sectorAt = (x, z, floor = 'calle') => SECTORS.find((s) => s.floor === floor && x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1) ?? null;

// ------------------------------------------------------------------ walls
// Segments [x0, z0, x1, z1, kind, floor]: the thin walls of the laundry shed
// on the roof (open to the east). Buildings are solid blocks (FURNITURE).
const W = (x0, z0, x1, z1, kind, floor) => [x0, z0, x1, z1, kind, floor];
export const WALLS = [
  W(SHED.x0, SHED.z0, SHED.x1, SHED.z0, 'wall', 'azotea'),
  W(SHED.x0, SHED.z1, SHED.x1, SHED.z1, 'wall', 'azotea'),
];
export const DOORS = [
  { floor: 'calle', x: 0, z: AURORA.z0, w: 2.2, label: 'EDIFICIO AURORA · 1928', face: 'north' },
  { floor: 'azotea', x: HUT.x0, z: 27.8, w: 1.2, label: 'ESCALERA', face: 'west' },
];

// The stairs: stand in the circle and you go up to the roof or down to the street.
export const LIFTS = [
  { id: 'subir', floor: 'calle', x: 1.8, z: 4.0, to: 'azotea', label: 'Subir a la azotea', arrive: { x: 5.8, z: 28.8, heading: -Math.PI / 2 } },
  { id: 'bajar', floor: 'azotea', x: 7.8, z: 27.8, to: 'calle', label: 'Bajar a la plaza', arrive: { x: 1.8, z: 1.4, heading: Math.PI } },
];
export const LIFT_RADIUS = 0.9;
export function liftAt(x, z, floor = 'calle') {
  return LIFTS.find((l) => l.floor === floor && Math.hypot(l.x - x, l.z - z) < LIFT_RADIUS) ?? null;
}

// ------------------------------------------------------------------ furniture
// { floor, type, x, z, w, d, rot } — w along x, d along z before `rot`
// quarter turns (rot 0: the front of a chair or a bench faces +z).
const F = (floor, type, x, z, w, d, rot = 0, extra = {}) => ({ floor, type, x, z, w, d, rot, ...extra });
const box2 = (floor, type, r, extra = {}) => F(floor, type, (r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2, r.x1 - r.x0, r.z1 - r.z0, 0, extra);
export const FURNITURE = [
  // ---- the street: the three blocks round the square and the tower.
  box2('calle', 'aurora', AURORA), box2('calle', 'block', WEST_BLOCK), box2('calle', 'block', EAST_BLOCK),
  box2('calle', 'torre', TOWER), box2('calle', 'fountain', FOUNTAIN),
  // The ambulance on duty, the fruit crates of Félix, the radio van.
  F('calle', 'ambulance', 26, -10, 2.4, 6), F('calle', 'crates', 30, 5, 6, 1.2),
  F('calle', 'van', -14, -37.8, 4, 2.4),
  // Benches and street lamps round the square.
  F('calle', 'bench', -8, -14, 2.2, 0.5), F('calle', 'bench', 8, -14, 2.2, 0.5),
  F('calle', 'bench', -30, -24, 2.2, 0.5, 1), F('calle', 'bench', 30, -24, 2.2, 0.5, 3),
  ...[[-10, -3], [10, -3], [-30, -36], [30, -36], [-36, -4], [36, -14], [-12, 20], [12, 12], [-12, 36], [22, 36]].map(([x, z]) => F('calle', 'lamp', x, z, 0.3, 0.3)),
  // The año viejo on its chair at the corner of the calle del Olmo.
  F('calle', 'dummy', -21, 33, 1.2, 1.2),
  // ---- the roof.
  box2('azotea', 'stage', STAGE),
  F('azotea', 'djbooth', 8, 7.8, 2.4, 1.2),
  F('azotea', 'bar', -12.8, 14.5, 1.2, 5),
  F('azotea', 'gifts', -7.5, 21, 3, 1.2),
  F('azotea', 'pots', -12.3, 28.3, 2.6, 2.6),
  F('azotea', 'chair', -12.2, 24.4, 0.55, 0.55, 1),
  F('azotea', 'pole', -3.2, 16, 0.16, 0.16), F('azotea', 'pole', 4.2, 16, 0.16, 0.16),
  F('azotea', 'washline', 0.5, 16, 7.4, 0.1, 0, { solid: false }),
  box2('azotea', 'tank', TANK),
  F('azotea', 'crate', 9.2, 16, 0.56, 0.4),
  F('azotea', 'washer', -13, 8.4, 0.7, 0.7),
  F('azotea', 'longtable', 1, 25.6, 8, 1.2), F('azotea', 'bench', 1, 24.3, 8, 0.4), F('azotea', 'bench', 1, 26.9, 8, 0.4, 2),
  box2('azotea', 'hut', HUT),
  F('azotea', 'bucket', 13, 9.6, 0.4, 0.4),
  F('azotea', 'antenna', 13, 19.8, 0.4, 0.4),
];

// ------------------------------------------------------------------ scenes
const L = (skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras = [], extra = {}) =>
  ({ skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras, ...extra });
// Dressed for a cold last night of the year: coats, scarves, a party shirt here and there.
export const LOOKS = {
  ezequiel: L('#e2b896', 'elderly', 'm', 'bald', '#d8d8d8', 'coat', '#4a3a2a', 'pants', '#2a2a2a', ['glasses', 'mustache'], { seed: 11 }),
  maite: L('#e8c0a0', 'adult', 'f', 'bob', '#4a2a18', 'coat', '#8a1a2a', 'pants', '#1a1a22', ['earrings', 'scarf'], { seed: 12 }),
  felix: L('#a8724e', 'adult', 'm', 'short', '#1a1410', 'jacket', '#2a5a3a', 'pants', '#2a2a30', ['cap'], { seed: 13 }),
  lisandro: L('#b9825c', 'elderly', 'm', 'short', '#9a9a9a', 'jacket', '#2a3a5a', 'pants', '#2a2a30', ['mustache'], { seed: 14 }),
  yesenia: L('#c99468', 'adult', 'f', 'curly', '#1a1210', 'coat', '#c8a040', 'jeans', '#24304a', ['suitcase', 'scarf'], { seed: 15 }),
  rocio: L('#d8a882', 'young', 'f', 'ponytail', '#2a1a12', 'jacket', '#1a5a8a', 'pants', '#1a3a6a', [], { seed: 16 }),
  hernan: L('#b9825c', 'adult', 'm', 'short', '#5a5a5a', 'sweater', '#6a3a2a', 'pants', '#2a2a2a', ['mustache', 'hat'], { seed: 17 }),
  luna: L('#c48f69', 'child', 'f', 'braids', '#1a1210', 'coat', '#e05a8a', 'pants', '#2a2a40', [], { seed: 18 }),
  marcela: L('#a8724e', 'adult', 'f', 'braids', '#120d0b', 'sweater', '#c84a2a', 'skirt', '#2a2a30', ['earrings'], { seed: 19 }),
  tito: L('#8d5a3c', 'young', 'm', 'curly', '#120d0b', 'shirt', '#e8e8f0', 'jeans', '#1a1a22', ['headphones'], { seed: 20 }),
  lupe: L('#b9825c', 'adult', 'f', 'long', '#120d0b', 'sweater', '#e8c020', 'jeans', '#24304a', ['earrings'], { seed: 21 }),
  caridad: L('#8d5a3c', 'old', 'f', 'bun', '#e8e8e8', 'coat', '#5a2a5a', 'skirt', '#2a2a2a', ['glasses', 'earrings'], { seed: 22 }),
  gregorio: L('#e2b896', 'old', 'm', 'bald', '#d0d0d0', 'coat', '#3a3a3a', 'pants', '#2a2a2a', ['hat', 'glasses'], { seed: 23 }),
  ramiro: L('#f0d6c0', 'adult', 'm', 'short', '#3a2a1a', 'jacket', '#3a4a6a', 'jeans', '#24304a', ['beard'], { seed: 24 }),
  marta: L('#c48f69', 'adult', 'f', 'ponytail', '#2a1a12', 'sweater', '#3a7a6a', 'jeans', '#24304a', [], { seed: 25 }),
  matias: L('#e8c0a0', 'young', 'm', 'short', '#4a2a18', 'coat', '#2a2a30', 'pants', '#1a1a22', ['scarf'], { seed: 26 }),
  valeria: L('#e2b896', 'young', 'f', 'long', '#2a1a12', 'coat', '#e8e0d0', 'pants', '#1a1a22', ['earrings'], { seed: 27 }),
  andres: L('#c99468', 'adult', 'm', 'short', '#2a2a2a', 'sweater', '#6a2a2a', 'pants', '#2a2a30', ['glasses', 'phone'], { seed: 28 }),
  ramona: L('#7a4a30', 'old', 'f', 'curly', '#c8c8c8', 'sweater', '#2a6ab8', 'skirt', '#2a2a2a', ['earrings'], { seed: 29 }),
};
const face = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);

const PLACES = {
  // ---- the street
  reloj: { floor: 'calle', spot: { x: 0, z: -22.6 }, npc: { x: 1.0, z: -24.4 }, pose: 'arms', mood: 'worried', look: LOOKS.ezequiel },
  uvas: { floor: 'calle', spot: { x: 30.6, z: 0.8 }, npc: { x: 30, z: 3.5 }, pose: 'carry', mood: 'smile', look: LOOKS.felix,
    extras: [{ x: 32.6, z: 2.6, pose: 'phone', mood: 'worried', look: LOOKS.maite }] },
  barrer: { floor: 'calle', spot: { x: -2.2, z: 1.8 }, npc: { x: -2.2, z: 4.6 }, pose: 'sweep', mood: 'sad', look: LOOKS.lisandro },
  maleta: { floor: 'calle', spot: { x: 19, z: 19 }, npc: { x: 19, z: 16.2 }, pose: 'stand', mood: 'smile', look: LOOKS.yesenia },
  enfermera: { floor: 'calle', spot: { x: 20.6, z: -8.2 }, npc: { x: 23.2, z: -8.4 }, pose: 'arms', mood: 'sad', look: LOOKS.rocio },
  anioviejo: { floor: 'calle', spot: { x: -16.4, z: 35 }, npc: { x: -18.6, z: 32.4 }, pose: 'point', mood: 'laugh', look: LOOKS.hernan,
    extras: [{ x: -19.4, z: 35.6, pose: 'stand', mood: 'smile', look: LOOKS.luna }] },
  // ---- the roof
  lentejas: { floor: 'azotea', spot: { x: -8.6, z: 14.5 }, npc: { x: -11.2, z: 14.5 }, pose: 'cook', mood: 'smile', look: LOOKS.marcela },
  dj: { floor: 'azotea', spot: { x: 8, z: 11.8 }, npc: { x: 8, z: 9.2 }, pose: 'arms', mood: 'worried', look: LOOKS.tito },
  amarillo: { floor: 'azotea', spot: { x: -7.5, z: 25.2 }, npc: { x: -7.5, z: 22.6 }, pose: 'wave', mood: 'laugh', look: LOOKS.lupe,
    extras: [{ x: -5.2, z: 23.2, pose: 'arms', mood: 'surprised', look: LOOKS.maite }] },
  abuela: { floor: 'azotea', spot: { x: -9.9, z: 24.2 }, npc: { x: -12.0, z: 24.4, heading: Math.PI / 2, seat: true }, pose: 'sit', mood: 'smile', look: LOOKS.caridad },
  vecino: { floor: 'azotea', spot: { x: 5.6, z: 22.4 }, npc: { x: 8.0, z: 23.6 }, pose: 'arms', mood: 'angry', look: LOOKS.gregorio },
  deseos: { floor: 'azotea', spot: { x: 0.4, z: 19.6 }, npc: { x: 0.4, z: 17.2 }, pose: 'read', mood: 'smile', look: LOOKS.luna },
  propositos: { floor: 'azotea', spot: { x: 6.8, z: 16.2 }, npc: { x: 9.2, z: 16, y: 0.44 }, pose: 'read', mood: 'worried', look: LOOKS.ramiro },
  perro: { floor: 'azotea', spot: { x: -8.2, z: 8.4 }, npc: { x: -11, z: 8.4 }, pose: 'crouch', mood: 'worried', look: LOOKS.marta },
  ex: { floor: 'azotea', spot: { x: -6.4, z: 10.8 }, npc: { x: -5.6, z: 8.2 }, pose: 'stand', mood: 'worried', look: LOOKS.matias,
    extras: [{ x: -7.6, z: 6.9, heading: Math.PI, pose: 'arms', mood: 'sad', look: LOOKS.valeria }] },
  husos: { floor: 'azotea', spot: { x: -1.2, z: 22.2 }, npc: { x: -1, z: 24.3, heading: Math.PI, seat: true }, pose: 'phone', mood: 'smile', look: LOOKS.andres },
  cubo: { floor: 'azotea', spot: { x: 11.4, z: 10.6 }, npc: { x: 12.4, z: 8.2 }, pose: 'carry', mood: 'surprised', look: LOOKS.ramona },
  campanadas: { floor: 'azotea', spot: { x: 0, z: 12.4 }, npc: { x: 0, z: 8.6, y: 0.5 }, pose: 'wave', mood: 'smile', look: LOOKS.maite,
    extras: [
      { x: -2.2, z: 8.4, y: 0.5, pose: 'stand', mood: 'love', look: LOOKS.caridad },
      { x: 2.4, z: 8.4, y: 0.5, pose: 'dance', mood: 'laugh', look: LOOKS.tito },
    ] },
};
for (const p of Object.values(PLACES)) {
  if (p.npc.heading == null) p.npc.heading = face(p.npc, p.spot);
  for (const e of p.extras ?? []) if (e.heading == null) e.heading = face(e, p.spot);
}

export const SCENES = STORY.map((story) => ({ ...story, ...PLACES[story.id] }));
export const SCENE_IDS = SCENES.map((s) => s.id);
export const sceneById = (id) => SCENES.find((s) => s.id === id);
export const SPOT_RADIUS = 1.1;

// ------------------------------------------------------------------ the crowd
// Seventeen neighbours and passers-by who stay put and talk to you (E): see
// invitados.mjs. Six down in the square and the streets, eleven on the roof.
export const CROWD = [
  { floor: 'calle', x: -7.4, z: -19.6, heading: 2.8, pose: 'phone', mood: 'smile' }, // Iker, photographs the tower
  { floor: 'calle', x: 12.6, z: -27.4, heading: -1.2, pose: 'arms', mood: 'neutral' }, // Begoña, waits for her son
  { floor: 'calle', x: -30, z: -8, heading: 1.2, pose: 'stand', mood: 'smile' }, // Wendy, sells hats
  { floor: 'calle', x: 36.4, z: -3.2, heading: -2.4, pose: 'carry', mood: 'neutral' }, // Don Aurelio, grapes for the family
  { floor: 'calle', x: 19.4, z: 26.6, heading: Math.PI, pose: 'stand', mood: 'worried' }, // Sofía, lost her keys
  { floor: 'calle', x: -6.6, z: 35.2, heading: 0.8, pose: 'wave', mood: 'laugh' }, // Bruno, the baker
  { floor: 'azotea', x: 3.6, z: 13.8, heading: 2.6, pose: 'dance', mood: 'laugh' }, // Nerea
  { floor: 'azotea', x: -3.4, z: 13.8, heading: -2.6, pose: 'stand', mood: 'smile' }, // Óliver
  { floor: 'azotea', x: -11.0, z: 19.6, heading: 1.2, pose: 'arms', mood: 'neutral' }, // Doña Pura
  { floor: 'azotea', x: 10.4, z: 19.2, heading: -1.6, pose: 'stand', mood: 'sad' }, // Joaquín
  { floor: 'azotea', x: 2.4, z: 28.2, heading: Math.PI, pose: 'stand', mood: 'smile' }, // Inma
  { floor: 'azotea', x: -4.8, z: 27.8, heading: 1.0, pose: 'phone', mood: 'worried' }, // Kevin
  { floor: 'azotea', x: 12.6, z: 12.4, heading: Math.PI, pose: 'point', mood: 'surprised' }, // Celeste
  { floor: 'azotea', x: -5.6, z: 18.4, heading: 0.6, pose: 'phone', mood: 'smile' }, // Rubén
  { floor: 'azotea', x: 5.8, z: 13.6, heading: -2.2, pose: 'dance', mood: 'smile' }, // Mariela
  { floor: 'azotea', x: 2.0, z: 24.3, heading: 0, pose: 'sit', seat: true, mood: 'tipsy' }, // Don Anselmo
  { floor: 'azotea', x: 4.0, z: 26.9, heading: Math.PI, pose: 'sit', seat: true, mood: 'smile' }, // Alba
];

// More people at the party and in the square: they don't stop to talk
// (their circles are charlas).
export const FILLERS = [
  { floor: 'azotea', x: -2.2, z: 11.0, heading: Math.PI, pose: 'dance', mood: 'laugh' },
  { floor: 'azotea', x: 2.6, z: 11.2, heading: Math.PI, pose: 'dance', mood: 'smile' },
  { floor: 'azotea', x: -0.8, z: 26.9, heading: Math.PI, pose: 'sit', seat: true, mood: 'smile' },
  { floor: 'azotea', x: 3.4, z: 24.3, heading: 0, pose: 'sit', seat: true, mood: 'laugh' },
  { floor: 'azotea', x: 1.4, z: 26.9, heading: Math.PI, pose: 'sit', seat: true, mood: 'tipsy' },
  { floor: 'azotea', x: -8.4, z: 17.2, heading: -1.4, pose: 'stand', mood: 'smile' },
  { floor: 'azotea', x: 11.8, z: 24.4, heading: -1.8, pose: 'stand', mood: 'neutral' },
  { floor: 'azotea', x: -3.6, z: 20.8, heading: 2.2, pose: 'stand', mood: 'smile' },
  { floor: 'calle', x: -24, z: -24, heading: Math.PI, pose: 'stand', mood: 'smile' },
  { floor: 'calle', x: 24, z: -24, heading: Math.PI, pose: 'stand', mood: 'neutral' },
  { floor: 'calle', x: -12, z: -30, heading: 1.6, pose: 'phone', mood: 'smile' },
  { floor: 'calle', x: 8, z: -36, heading: Math.PI, pose: 'stand', mood: 'laugh' },
  { floor: 'calle', x: -36, z: -30, heading: 1.2, pose: 'arms', mood: 'neutral' },
  { floor: 'calle', x: 34, z: -32, heading: -1.6, pose: 'stand', mood: 'smile' },
  { floor: 'calle', x: -8, z: -14.6, heading: Math.PI, pose: 'sit', seat: true, mood: 'sleepy' },
  { floor: 'calle', x: 28, z: 1.2, heading: 0, pose: 'stand', mood: 'neutral' },
];

// People who walk: a delivery rider along the calle de la Luna, a couple
// across the square, a neighbour along the calle del Sereno, and on the roof
// a neighbour carrying trays from the bar to the long table.
const P = (skin, age, body, hair, hairColor, top, topColor, bottom, bottomColor, extras = [], seed = 0) => L(skin, age, body, hair, hairColor, top, topColor, bottom, bottomColor, extras, { seed });
export const WALKERS = [
  { floor: 'calle', look: P('#c99468', 'young', 'm', 'short', '#1a1210', 'jacket', '#2a8a4a', 'pants', '#2a2a30', ['cap', 'backpack'], 901), path: [[16, -4], [16, 36], [16, -4]], speed: 1.3, pause: 2 },
  { floor: 'calle', look: P('#e8c0a0', 'adult', 'f', 'long', '#6a3a1a', 'coat', '#a83a5a', 'pants', '#1a1a22', ['scarf'], 902), path: [[-38, -20], [-10, -20]], speed: 0.9, pause: 4 },
  { floor: 'calle', look: P('#8d5a3c', 'adult', 'm', 'short', '#120d0b', 'coat', '#3a3a4a', 'pants', '#1a1a22', [], 903), path: [[-12, 37.4], [12, 37.4]], speed: 1.0, pause: 3 },
  { floor: 'azotea', look: P('#e2b896', 'young', 'f', 'ponytail', '#3a2416', 'sweater', '#f4f0ea', 'pants', '#2a2a30', [], 904), path: [[-9.8, 12.8], [-9.8, 22.0]], speed: 0.9, pause: 3, carry: true },
];

// Short lines people say as you walk past (shown as bubbles near them).
export const CHATTER = [
  '¿Quién tiene las uvas?', '¡Qué frío hace!', '¿Ya funciona el reloj?', '¡Feliz año, vecina!', 'Mira cuánta gente hay en la plaza.',
  'Este año sí voy al gimnasio.', '¿Me pasas una servilleta?', '¡Que suene la música!', '¿Cuánto falta para las doce?', 'Yo me como las uvas peladas.',
  'Mi madre me llama cada cinco minutos.', 'Huele a churros desde aquí.', '¿Dónde está Canelo?', '¡Adiós, 2026!', 'Qué rápido ha pasado el año.',
];

// Radio Monteclaro on the loudspeakers of the square and Maite's microphone.
export const ANNOUNCEMENTS = [
  'Radio Monteclaro: buenas noches desde la Plaza del Reloj. Esta noche, cielo despejado, cero grados y miles de personas esperando las campanadas.',
  'Megafonía de la plaza: por favor, no suban a la fuente. Hay sitio para todos detrás de las vallas.',
  'Maite, en la azotea: vecinos, las uvas están en la barra. Doce por persona, ni una más.',
  'Radio Monteclaro: el reloj de la torre está parado desde las nueve menos trece. Su relojero ya trabaja en él.',
  'Megafonía de la plaza: los fuegos artificiales empiezan justo después de la última campanada. Abríguense bien.',
  'Maite, en la azotea: el que tenga un cable para el portátil del DJ, que baje a la cabina, por favor.',
  'Radio Monteclaro: hay ambulancia y bomberos de guardia en la plaza. Si alguien se encuentra mal, que avise.',
  'Maite, en la azotea: el año viejo se quema a las doce y cinco en la esquina del Olmo. Con permiso y con bombera.',
];

// ------------------------------------------------------------------ colliders
const box = (x0, z0, x1, z1) => ({ x0: Math.min(x0, x1), x1: Math.max(x0, x1), z0: Math.min(z0, z1), z1: Math.max(z0, z1) });
export function footprint(item) {
  const turned = item.rot === 1 || item.rot === 3;
  const w = turned ? item.d : item.w, d = turned ? item.w : item.d;
  return box(item.x - w / 2, item.z - d / 2, item.x + w / 2, item.z + d / 2);
}
export function wallBox([x0, z0, x1, z1]) {
  const h = WALL / 2;
  return x0 === x1 ? box(x0 - h, z0, x1 + h, z1) : box(x0, z0 - h, x1, z1 + h);
}

const NOT_SOLID = new Set(['washline']);
const TALL = new Set(['aurora', 'block', 'torre', 'hut', 'tank', 'ambulance', 'van']);
// How high you stand after jumping onto something (Space).
const TOPS = { stage: 0.5, bench: 0.45, crates: 0.8, chair: 0.46, crate: 0.44, gifts: 0.78, longtable: 0.76, pots: 0.6, washer: 0.85, bucket: 0.36 };
export function topOf(item) { return TOPS[item.type] ?? null; }

export function cameraBlockers(floor = 'calle') {
  return [...WALLS.filter((w) => w[5] === floor).map(wallBox), ...FURNITURE.filter((f) => f.floor === floor && TALL.has(f.type)).map(footprint)];
}

export function scenePeople(floor = 'calle') {
  return SCENES.filter((s) => s.floor === floor).flatMap((s) => [s.npc, ...(s.extras ?? [])]);
}
export function solidsFor(floor = 'calle') {
  const walls = WALLS.filter((w) => w[5] === floor).map((w) => ({ ...wallBox(w), prop: 'wall' }));
  const things = FURNITURE.filter((f) => f.floor === floor && f.solid !== false && !NOT_SOLID.has(f.type)).map((f) => ({ ...footprint(f), ...(topOf(f) != null ? { top: topOf(f) } : {}), prop: f.type }));
  const people = scenePeople(floor).map((p) => ({ ...box(p.x - 0.3, p.z - 0.3, p.x + 0.3, p.z + 0.3), person: true }));
  return [...walls, ...things, ...people];
}

// The white circle under the player, if any (on this floor).
export function spotAt(x, z, floor = 'calle', radius = SPOT_RADIUS) {
  let best = null, distance = radius;
  for (const scene of SCENES) {
    if (scene.floor !== floor) continue;
    const d = Math.hypot(scene.spot.x - x, scene.spot.z - z);
    if (d < distance) { distance = d; best = scene.id; }
  }
  return best;
}

// The closest circle not played yet: on this floor first, else the stairs.
export function nextSpot(x, z, done = [], floor = 'calle') {
  let best = null, distance = Infinity;
  for (const scene of SCENES) {
    if (done.includes(scene.id) || scene.floor !== floor) continue;
    const d = Math.hypot(scene.spot.x - x, scene.spot.z - z);
    if (d < distance) { distance = d; best = scene; }
  }
  return best;
}

// Where the player stands when a scene opens: in the circle, facing the person.
export function sceneFraming(scene) {
  const dx = scene.npc.x - scene.spot.x, dz = scene.npc.z - scene.spot.z;
  return { x: scene.spot.x, z: scene.spot.z, heading: Math.atan2(dx, dz), floor: scene.floor };
}

// One frame of the white circles: a circle opens once the player has stood
// still in it; it stays spent until they walk out.
export function circleStep(circle, here, opened, speed, dt) {
  let { inside: at, still, spent } = circle;
  if (opened) return { inside: null, still: 0, spent: opened, open: null };
  if (here !== at) { at = here; still = 0; if (!here) spent = null; }
  still = at && speed < 0.3 ? still + dt : 0;
  const open = at && spent !== at && still > 0.45 ? at : null;
  if (open) spent = open;
  return { inside: at, still, spent, open };
}

// A walker's position after `t` seconds on its loop (with pauses).
export function walkerAt(walker, t) {
  const pts = walker.path;
  const legs = pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return { p, q, len: Math.hypot(q[0] - p[0], q[1] - p[1]) }; });
  const pause = walker.pause ?? 0;
  const total = legs.reduce((s, l) => s + l.len / walker.speed + pause, 0) || 1;
  let left = (((t + (walker.delay ?? 0)) % total) + total) % total;
  for (const leg of legs) {
    const walk = leg.len / walker.speed;
    if (left < walk) {
      const k = walk ? left / walk : 0;
      return { x: leg.p[0] + (leg.q[0] - leg.p[0]) * k, z: leg.p[1] + (leg.q[1] - leg.p[1]) * k, heading: Math.atan2(leg.q[0] - leg.p[0], leg.q[1] - leg.p[1]), moving: true };
    }
    left -= walk;
    if (left < pause) return { x: leg.q[0], z: leg.q[1], heading: Math.atan2(leg.q[0] - leg.p[0], leg.q[1] - leg.p[1]), moving: false };
    left -= pause;
  }
  return { x: pts[0][0], z: pts[0][1], heading: 0, moving: false };
}

// Landmarks with a conversation circle of their own (charlas-3d).
export const LANDMARKS = [
  { floor: 'calle', id: 'placa', x: -7.2, z: -24.2, r: 1.2, title: 'La placa de la torre', intro: '«Torre del Reloj · 1866». Debajo, alguien ha dejado una vela.', themes: ['historia', 'tiempo'] },
  { floor: 'calle', id: 'fuente', x: -20, z: -8.4, r: 1.2, title: 'La fuente de la plaza', intro: 'En el agua brillan monedas de muchos países.', themes: ['viaje', 'tiempo'] },
  { floor: 'calle', id: 'vallas', x: 14, z: -38.4, r: 1.2, title: 'Las vallas de la plaza', intro: 'Detrás de las vallas, miles de personas esperan las campanadas.', themes: ['fiesta', 'calle'] },
  { floor: 'azotea', id: 'tendedero', x: -3.8, z: 17.8, r: 1.1, title: 'El viejo tendedero', intro: 'Pinzas de colores y papeles con deseos que se mueven con el viento.', themes: ['familia', 'tiempo'] },
  { floor: 'azotea', id: 'vista', x: 12.2, z: 22.2, r: 1.1, title: 'La vista desde la azotea', intro: 'Abajo, la plaza llena; enfrente, la torre con sus cuatro esferas.', themes: ['calle', 'fiesta'] },
];
