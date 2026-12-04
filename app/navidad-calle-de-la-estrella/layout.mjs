// Nochebuena en la Calle de la Estrella · the street as plain data. One
// straight street runs south to north: you walk in at the south end (+z), the
// sixteen houses face each other (even numbers on the west, x < 0, where it
// snows; odd numbers on the east, x > 0, a warm summer night), a white line
// runs down the middle of the road with the long table of the dinner on top of
// it, and at the north end (-z) opens the Plaza de la Estrella: the Star hangs
// over it, the church atrium of the choir to the west, the big screen to the
// north and the far end of summer to the east. Units are metres: x grows to
// the east, z grows to the south (the entrance), y is up; a heading of 0 faces
// +z. The renderer (navidad3d.ts, World3D.tsx) only draws what is here, so
// movement, the circles and «nobody inside an object» are tested without WebGL.
import { STORY } from './story.mjs';

export const WALL = 0.3;
export const BOUNDS = { minX: -26, maxX: 26, minZ: -66, maxZ: 62 };

// You walk in at the south end of the street at six in the evening, facing the Star.
export const SPAWN = { x: 0, z: 60, heading: Math.PI };

// ------------------------------------------------------------------ areas
export const ROAD = { x0: -5, x1: 5, z0: -48, z1: 62 };
export const WEST_WALK = { x0: -9, x1: -5, z0: -48, z1: 62 };
export const EAST_WALK = { x0: 5, x1: 9, z0: -48, z1: 62 };
export const PLAZA = { x0: -24, x1: 24, z0: -64, z1: -48 };
export const ATRIO = { x0: -24, x1: -11, z0: -64, z1: -50 };
export const FONDO = { x0: 12, x1: 24, z0: -64, z1: -50 };
export const ENTRADA = { x0: -9, x1: 9, z0: 50, z1: 62 };
export const TABLE = { x0: -2.2, x1: 2.2, z0: -8.5, z1: 12.5 };
// Where the Star hangs (x, height, z) and since when.
export const STAR = { x: 0, y: 10.5, z: -55, since: 1951 };

// The sixteen houses: odd numbers on the east (summer), even on the west
// (winter), two by two from the entrance to the plaza. Each house is a solid
// block behind a front yard with a low fence and a gate.
export const HOUSE_STEP = 12;
export const HOUSES = Array.from({ length: 16 }, (_, i) => {
  const n = i + 1, east = n % 2 === 1, k = Math.ceil(n / 2);
  const z = 50 - HOUSE_STEP * (k - 0.5);
  const x0 = east ? 13 : -24, x1 = east ? 24 : -13;
  return { n, east, x: east ? 18.5 : -18.5, z, x0, x1, z0: z - 5.3, z1: z + 5.3, yard: { x0: east ? 9 : -13, x1: east ? 13 : -9, z0: z - 5.3, z1: z + 5.3 } };
});
export const houseByNumber = (n) => HOUSES.find((h) => h.n === n);
// The country every house celebrates like (the street's own map legend).
export const COUNTRIES = { 1: 'Colombia', 2: 'España', 3: 'Venezuela', 4: 'México', 5: 'Puerto Rico', 6: 'Guatemala', 7: 'Uruguay', 8: 'España y Argentina', 9: 'Chile', 10: 'Ecuador', 11: 'Perú', 12: 'Cuba', 13: 'Costa Rica', 14: 'Bolivia', 15: 'Argentina', 16: 'Honduras' };

const inside = (r, x, z) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1;
export const isWinter = (x) => x < 0;
// The whole street is open to the sky; under the long table's garland the camera stays a little lower.
export function ceilingAt(x, z) {
  if (inside(TABLE, x, z)) return 6;
  return 14;
}
export const roofed = (x, z) => ceilingAt(x, z) < 5;
export const jumpSpeedFor = () => 7.6;

// ------------------------------------------------------------------ sectors
const S = (id, name, x0, z0, x1, z1, sound) => ({ id, name, x0, z0, x1, z1, sound });
export const SECTORS = [
  ...HOUSES.map((h) => S(`casa${h.n}`, `Casa ${h.n} · ${COUNTRIES[h.n]}`, h.yard.x0, h.z0, h.yard.x1, h.z1, h.east ? 'summer' : 'snow')),
  S('raya', 'La raya del medio', -1.6, 12.5, 1.6, 50, 'street'),
  S('mesa', 'La mesa larga', TABLE.x0 - 1.6, TABLE.z0, TABLE.x1 + 1.6, TABLE.z1, 'table'),
  S('atrio', 'El atrio del coro', ATRIO.x0, ATRIO.z0, ATRIO.x1, ATRIO.z1, 'choir'),
  S('fondo', 'El fondo del verano', FONDO.x0, FONDO.z0, FONDO.x1, FONDO.z1, 'summer'),
  S('plaza', 'La plaza de la Estrella', PLAZA.x0, PLAZA.z0, PLAZA.x1, PLAZA.z1, 'plaza'),
  S('entrada', 'La entrada de la calle', ENTRADA.x0, ENTRADA.z0, ENTRADA.x1, ENTRADA.z1, 'street'),
  S('par', 'La acera del invierno', -13, -48, -0.01, 62, 'snow'),
  S('impar', 'La acera del verano', 0, -48, 13, 62, 'summer'),
  S('calle', 'La Calle de la Estrella', BOUNDS.minX, BOUNDS.minZ, BOUNDS.maxX, BOUNDS.maxZ, 'street'),
];
export const sectorAt = (x, z) => SECTORS.find((s) => x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1) ?? null;

// ------------------------------------------------------------------ walls
// Segments [x0, z0, x1, z1, kind]: 'fence' the low fences of the front yards
// (a gate in the middle of each), 'wall' the walls round the plaza.
const W = (x0, z0, x1, z1, kind = 'wall') => [x0, z0, x1, z1, kind];
function alongZ(x, z0, z1, kind, holes = []) {
  const out = []; let at = z0;
  for (const [z, w] of [...holes].sort((a, b) => a[0] - b[0])) { if (z - w / 2 > at) out.push(W(x, at, x, z - w / 2, kind)); at = z + w / 2; }
  if (z1 > at) out.push(W(x, at, x, z1, kind));
  return out;
}
function alongX(z, x0, x1, kind, holes = []) {
  const out = []; let at = x0;
  for (const [x, w] of [...holes].sort((a, b) => a[0] - b[0])) { if (x - w / 2 > at) out.push(W(at, z, x - w / 2, z, kind)); at = x + w / 2; }
  if (x1 > at) out.push(W(at, z, x1, z, kind));
  return out;
}
export const GATE = 2.6;
export const WALLS = [
  // Every front yard: a fence along the pavement with a gate, and short fences between neighbours.
  ...HOUSES.flatMap((h) => alongZ(h.east ? 9 : -9, h.z0, h.z1, 'fence', [[h.z, GATE]])),
  ...HOUSES.flatMap((h) => [W(h.east ? 9 : -13, h.z0, h.east ? 13 : -9, h.z0, 'fence'), W(h.east ? 9 : -13, h.z1, h.east ? 13 : -9, h.z1, 'fence')]),
  // The plaza: the old walls behind the church and behind the screen, open to the street.
  ...alongX(PLAZA.z0, PLAZA.x0, PLAZA.x1, 'wall'),
  ...alongZ(PLAZA.x0, PLAZA.z0, PLAZA.z1, 'wall'), ...alongZ(PLAZA.x1, PLAZA.z0, PLAZA.z1, 'wall'),
];

// ------------------------------------------------------------------ furniture
// { type, x, z, w, d, rot } — w along x, d along z before `rot` quarter turns
// (rot 0: the front of a chair or a bench faces +z).
const F = (type, x, z, w, d, rot = 0, extra = {}) => ({ type, x, z, w, d, rot, ...extra });
const LAMP_Z = [52, 38, 26, 14, 2, -10, -22, -34, -46];
export const FURNITURE = [
  // The houses themselves: solid blocks (you see their fronts, windows and roofs).
  ...HOUSES.map((h) => F('house', h.x, h.z, h.x1 - h.x0, h.z1 - h.z0, 0, { n: h.n, east: h.east })),
  // A street lamp every twelve metres on each pavement.
  ...LAMP_Z.flatMap((z) => [F('lamp', -8.4, z, 0.3, 0.3), F('lamp', 8.4, z, 0.3, 0.3)]),
  // Fir trees in the snowy yards, palms in the warm ones (corners of the yards).
  ...HOUSES.map((h) => F(h.east ? 'palm' : 'pine', h.east ? 12.0 : -12.0, h.z + 4.1, 0.9, 0.9)),
  // The long table of the dinner, right on the white line: half in the snow, half in the heat.
  F('longtable', 0, 2, 20, 1.2, 1), F('bench', -1.25, 2, 20, 0.4, 1), F('bench', 1.25, 2, 20, 0.4, 3),
  // The delivery van on the white line at the entrance, with the wet parcels by its side.
  F('van', 0, 55.4, 2.2, 5.0), F('parcels', 2.6, 58.4, 1.4, 1.0), F('parcels', -2.6, 56.4, 1.2, 0.9),
  // Casa 2: the bench by the door (Don Julián's turrón). Casa 4: the piñata on its rope.
  F('chair', -12.3, 46.6, 0.55, 0.55, 1), F('pinata', -7.0, 28.6, 0.8, 0.8, 0, { solid: false }),
  // Casa 7: the doormat bench where Lola lies. Casa 13: the steps where Santi sits.
  F('dog', 11.6, 6.4, 0.9, 0.5), F('steps', 12.6, -29.6, 1.6, 0.8, 3),
  // Casa 11: Doña Camila's folding table with the pot of chocolate.
  F('choctable', 8.2, -16.0, 0.8, 1.8),
  // Casa 15: the brick grill of the asado.
  F('grill', 10.8, -43.2, 1.6, 0.8),
  // Snowmen in the winter yards that have no scene.
  F('snowman', -10.6, -8.0, 0.8, 0.8), F('snowman', -10.6, -32.0, 0.8, 0.8),
  // The plaza: the church front and its steps (the atrium), the big screen, benches, the old fountain.
  F('church', -17.5, -62.6, 12, 2.4), F('screen', 0, -63.0, 9, 1.2), F('fountain', 6.4, -56.4, 2.2, 2.2),
  F('bench', -6.0, -49.6, 3.0, 0.45, 2), F('bench', 9.6, -60.4, 3.0, 0.45, 0), F('bench', -8.6, -61.6, 3.0, 0.45, 0),
  // The choir's music stands, and the far end of summer: Lorenzo's crates of fireworks by the wall.
  F('stand', -16.0, -57.2, 0.5, 0.5), F('firecrates', 20.6, -60.0, 1.8, 1.0), F('firecrates', 22.2, -58.4, 1.0, 1.4),
  F('palm', 22.6, -51.6, 0.9, 0.9),
];

// ------------------------------------------------------------------ scenes
const L = (skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras = [], extra = {}) =>
  ({ skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras, ...extra });
export const LOOKS = {
  pura: L('#e8c4a4', 'elderly', 'f', 'bun', '#d8d4d0', 'coat', '#8a1e2a', 'skirt', '#2a2a30', ['glasses', 'earrings'], { seed: 11 }),
  julian: L('#e2b896', 'elderly', 'm', 'bald', '#c8c8c8', 'sweater', '#2a4a3a', 'pants', '#3a3028', ['mustache', 'glasses'], { seed: 12 }),
  lupita: L('#b9825c', 'adult', 'f', 'braids', '#120d0b', 'coat', '#c8402a', 'skirt', '#2a2a40', ['earrings'], { seed: 13 }),
  jorge: L('#a8724e', 'adult', 'm', 'short', '#120d0b', 'sweater', '#3a3a5a', 'jeans', '#24304a', ['mustache'], { seed: 14 }),
  rosalba: L('#c48f69', 'elderly', 'f', 'curly', '#e0e0e0', 'apron', '#f4f0ea', 'skirt', '#5a2a3a', ['glasses'], { seed: 15 }),
  andres: L('#c99468', 'adult', 'm', 'curly', '#2a1a12', 'apron', '#e8d8b0', 'pants', '#2a2a30', ['beard'], { seed: 16 }),
  dayana: L('#8d5a3c', 'young', 'f', 'ponytail', '#120d0b', 'jacket', '#e0a020', 'pants', '#2a2a30', ['cap'], { seed: 17 }),
  wilfredo: L('#b9825c', 'adult', 'm', 'short', '#2a2a2a', 'shirt', '#f4f0ea', 'pants', '#c8b890', ['hat', 'mustache'], { seed: 18 }),
  anselmo: L('#e8c0a0', 'old', 'm', 'short', '#e8e8e8', 'sweater', '#5a5040', 'pants', '#2a2a2a', ['glasses'], { seed: 19 }),
  nuria: L('#f0d6c0', 'adult', 'f', 'bob', '#5a3a1a', 'coat', '#2a5a7a', 'jeans', '#24304a', [], { seed: 20 }),
  facundo: L('#e2b896', 'adult', 'm', 'short', '#3a2416', 'shirt', '#6a8ab8', 'jeans', '#24304a', ['beard'], { seed: 21 }),
  marta: L('#a8724e', 'elderly', 'f', 'braids', '#3a3030', 'shirt', '#5a2a8a', 'skirt', '#2a4a3a', ['earrings'], { seed: 22 }),
  catalina: L('#e8c0a0', 'adult', 'f', 'long', '#3a2416', 'apron', '#f4f0ea', 'shorts', '#2a3a2a', [], { seed: 23 }),
  camila: L('#a8724e', 'adult', 'f', 'bun', '#120d0b', 'shirt', '#e8a0c0', 'skirt', '#3a2a2a', ['earrings'], { seed: 24 }),
  maria: L('#c99468', 'adult', 'f', 'ponytail', '#2a1a12', 'shirt', '#3a8a6a', 'jeans', '#24304a', [], { seed: 25 }),
  santi: L('#c99468', 'child', 'm', 'short', '#2a1a12', 'shirt', '#e8402a', 'shorts', '#2a2a30', [], { seed: 26 }),
  elena: L('#e8c4a4', 'adult', 'f', 'long', '#8a5a2a', 'shirt', '#f4f0ea', 'shorts', '#3a5a8a', ['glasses'], { seed: 27 }),
  karla: L('#b9825c', 'young', 'f', 'curly', '#120d0b', 'coat', '#1e3a6a', 'skirt', '#2a2a2a', ['earrings'], { seed: 28 }),
  emilio: L('#6a4430', 'elderly', 'm', 'short', '#5a5a5a', 'jacket', '#f07020', 'pants', '#2a3a5a', ['cap'], { seed: 29 }),
  lorenzo: L('#e2b896', 'adult', 'm', 'short', '#2a1a12', 'shirt', '#c8402a', 'shorts', '#2a2a30', ['cap'], { seed: 30 }),
};
const face = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);

const PLACES = {
  estrella: { spot: { x: 8.0, z: -50.6 }, npc: { x: 8.0, z: -53.2 }, pose: 'read', mood: 'worried', look: LOOKS.pura },
  turron: { spot: { x: -10.4, z: 44.0 }, npc: { x: -12.3, z: 42.4 }, pose: 'wave', mood: 'laugh', look: LOOKS.julian,
    extras: [{ x: -12.3, z: 45.7, pose: 'arms', mood: 'worried', look: LOOKS.pura }] },
  posada: { spot: { x: -7.0, z: 31.0 }, npc: { x: -6.6, z: 33.6 }, pose: 'arms', mood: 'worried', look: LOOKS.lupita,
    extras: [{ x: -12.4, z: 32.0, pose: 'arms', mood: 'laugh', look: LOOKS.jorge }] },
  novena: { spot: { x: 10.4, z: 44.0 }, npc: { x: 12.3, z: 42.3 }, pose: 'cook', mood: 'worried', look: LOOKS.rosalba },
  hallacas: { spot: { x: 10.4, z: 32.0 }, npc: { x: 12.3, z: 30.3 }, pose: 'phone', mood: 'smile', look: LOOKS.andres },
  paquetes: { spot: { x: 3.6, z: 53.2 }, npc: { x: 3.4, z: 55.8 }, pose: 'carry', mood: 'worried', look: LOOKS.dayana },
  parranda: { spot: { x: 7.0, z: 19.0 }, npc: { x: 7.4, z: 21.6 }, pose: 'wave', mood: 'smile', look: LOOKS.wilfredo },
  solo: { spot: { x: 10.4, z: 8.6 }, npc: { x: 12.4, z: 7.6 }, pose: 'stand', mood: 'sad', look: LOOKS.anselmo },
  reyes: { spot: { x: -10.4, z: 8.0 }, npc: { x: -12.3, z: 6.4 }, pose: 'arms', mood: 'worried', look: LOOKS.nuria,
    extras: [{ x: -12.3, z: 9.7, pose: 'arms', mood: 'neutral', look: LOOKS.facundo }] },
  nacimiento: { spot: { x: -10.4, z: 20.0 }, npc: { x: -12.3, z: 18.3 }, pose: 'read', mood: 'sad', look: LOOKS.marta },
  pan: { spot: { x: 10.4, z: -4.0 }, npc: { x: 12.3, z: -5.7 }, pose: 'carry', mood: 'scared', look: LOOKS.catalina },
  chocolatada: { spot: { x: 6.4, z: -14.0 }, npc: { x: 8.4, z: -17.6 }, pose: 'cook', mood: 'worried', look: LOOKS.camila },
  nino: { spot: { x: 10.4, z: -27.4 }, npc: { x: 11.4, z: -25.6 }, pose: 'arms', mood: 'worried', look: LOOKS.maria,
    extras: [{ x: 12.6, z: -29.4, heading: -Math.PI / 2, seat: true, pose: 'sit', mood: 'sad', look: LOOKS.santi }] },
  pelea: { spot: { x: 10.4, z: -40.0 }, npc: { x: 12.3, z: -41.6 }, pose: 'cook', mood: 'angry', look: LOOKS.elena,
    extras: [{ x: 12.3, z: -38.3, pose: 'arms', mood: 'sad', look: LOOKS.facundo }] },
  villancico: { spot: { x: -16.0, z: -53.6 }, npc: { x: -16.0, z: -56.2 }, pose: 'point', mood: 'worried', look: LOOKS.karla },
  aguinaldo: { spot: { x: 0.0, z: 25.6 }, npc: { x: 0.2, z: 28.2 }, pose: 'carry', mood: 'neutral', look: LOOKS.emilio },
  fuegos: { spot: { x: 17.0, z: -55.0 }, npc: { x: 18.4, z: -57.4 }, pose: 'carry', mood: 'smile', look: LOOKS.lorenzo,
    extras: [{ x: 15.4, z: -57.4, pose: 'arms', mood: 'worried', look: LOOKS.catalina }] },
  medianoche: { spot: { x: 0.0, z: -53.0 }, npc: { x: -0.6, z: -55.6 }, pose: 'wave', mood: 'love', look: LOOKS.pura,
    extras: [
      { x: -2.6, z: -55.2, pose: 'wave', mood: 'laugh', look: LOOKS.julian },
      { x: 1.6, z: -55.4, pose: 'stand', mood: 'love', look: LOOKS.anselmo },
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
// Seventeen neighbours who stay put and talk to you (E): see invitados.mjs.
export const CROWD = [
  { x: -6.8, z: 47.2, heading: 1.2, pose: 'arms', mood: 'smile' }, // Gregorio, the kiosk man, winter pavement
  { x: 6.6, z: 40.6, heading: -1.4, pose: 'phone', mood: 'neutral' }, // Yesenia, summer pavement
  { x: -11.0, z: -2.0, heading: 1.6, pose: 'stand', mood: 'smile' }, // Don Ramiro, casa 10
  { x: 11.2, z: -13.2, heading: -1.6, pose: 'arms', mood: 'laugh' }, // Marisa, casa 11's neighbour
  { x: -11.0, z: -14.2, heading: 1.4, pose: 'stand', mood: 'smile' }, // Yamilé, casa 12
  { x: -11.0, z: -26.0, heading: 1.6, pose: 'wave', mood: 'smile' }, // Wilson, casa 14
  { x: -11.0, z: -38.2, heading: 1.4, pose: 'arms', mood: 'neutral' }, // Doña Ofelia, casa 16
  { x: 1.05, z: 8.6, heading: -Math.PI / 2, pose: 'sit', seat: true, mood: 'tipsy' }, // Don Benito, at the long table
  { x: -1.05, z: -3.0, heading: Math.PI / 2, pose: 'sit', seat: true, mood: 'smile' }, // Julia, at the long table
  { x: 6.8, z: -36.0, heading: -1.4, pose: 'stand', mood: 'smile' }, // Kevin's cousin Brayan, summer pavement
  { x: -6.8, z: 14.6, heading: 1.2, pose: 'carry', mood: 'neutral' }, // Esteban, carrying chairs
  { x: -19.6, z: -55.0, heading: 0.8, pose: 'stand', mood: 'love' }, // Padre Iván, the atrium
  { x: -13.4, z: -57.4, heading: -0.8, pose: 'stand', mood: 'smile' }, // Abril, a voice of the choir
  { x: 12.6, z: -61.0, heading: -0.6, pose: 'arms', mood: 'worried' }, // Héctor, the electrician of the Star
  { x: -4.4, z: -60.2, heading: 0.4, pose: 'read', mood: 'neutral' }, // Inés, the screen technician
  { x: 6.6, z: 2.4, heading: -1.6, pose: 'carry', mood: 'smile' }, // Rocío, the waitress of the dinner
  { x: -6.6, z: 53.6, heading: 2.4, pose: 'stand', mood: 'worried' }, // Matías, the neighbour back from abroad
];

// More neighbours: they don't stop to talk (their circles are charlas).
export const FILLERS = [
  // The children with candles at the posada of casa 4.
  { x: -6.2, z: 30.0, heading: -1.6, pose: 'stand', mood: 'smile', child: true },
  { x: -5.6, z: 31.6, heading: -1.6, pose: 'stand', mood: 'worried', child: true },
  { x: -6.0, z: 29.0, heading: -1.4, pose: 'wave', mood: 'smile', child: true },
  // At the long table.
  { x: -1.05, z: 5.0, heading: Math.PI / 2, pose: 'sit', seat: true, mood: 'laugh' },
  { x: -1.05, z: -6.0, heading: Math.PI / 2, pose: 'sit', seat: true, mood: 'smile' },
  { x: 1.05, z: 0.0, heading: -Math.PI / 2, pose: 'sit', seat: true, mood: 'smile' },
  { x: 1.05, z: -5.4, heading: -Math.PI / 2, pose: 'sit', seat: true, mood: 'tipsy' },
  { x: -1.05, z: 10.0, heading: Math.PI / 2, pose: 'sit', seat: true, mood: 'neutral' },
  // The choir on the church steps.
  { x: -18.0, z: -59.6, heading: 0.2, pose: 'stand', mood: 'smile' },
  { x: -16.6, z: -59.8, heading: 0, pose: 'stand', mood: 'neutral' },
  { x: -15.2, z: -59.6, heading: -0.2, pose: 'stand', mood: 'smile' },
  // The plaza and the pavements.
  { x: 3.6, z: -59.0, heading: 0.4, pose: 'phone', mood: 'smile' },
  { x: -9.4, z: -51.4, heading: 2.6, pose: 'arms', mood: 'neutral' },
  { x: 6.6, z: 27.6, heading: -1.6, pose: 'stand', mood: 'smile' },
  { x: -6.6, z: -20.0, heading: 1.6, pose: 'phone', mood: 'neutral' },
  { x: 6.6, z: -24.0, heading: -1.2, pose: 'arms', mood: 'laugh' },
];

// Three people who walk: a boy running up and down the summer pavement, a
// neighbour carrying chairs to the long table, and a couple's dog walker in the snow.
const P = (skin, age, body, hair, hairColor, top, topColor, bottom, bottomColor, extras = [], seed = 0) => L(skin, age, body, hair, hairColor, top, topColor, bottom, bottomColor, extras, { seed });
export const WALKERS = [
  { look: P('#c99468', 'child', 'm', 'short', '#120d0b', 'shirt', '#2a8ac8', 'shorts', '#2a2a30', [], 901), path: [[4.0, 46], [4.0, -44], [4.0, 46]], speed: 2.2, pause: 2 },
  { look: P('#e2b896', 'young', 'f', 'ponytail', '#6a3a1a', 'coat', '#7a2a5a', 'jeans', '#24304a', [], 902), path: [[-3.6, 44], [-3.6, 14], [-3.6, 44]], speed: 1.0, pause: 3, carry: true },
  { look: P('#8d5a3c', 'adult', 'm', 'curly', '#2a1a12', 'coat', '#3a4a3a', 'jeans', '#24304a', ['hat'], 903), path: [[-4.0, -44], [-4.0, 12], [-4.0, -44]], speed: 1.1, pause: 4 },
];

// Short lines people say as you walk past (shown as bubbles near them).
export const CHATTER = [
  '¡Feliz Nochebuena!', '¿Ya has visto la nieve de enfrente?', 'Qué calor hace en esta acera.', '¡Cuidado, que resbala!', '¿A qué hora es la cena?',
  'Huele a turrón.', 'Este año sí se enciende.', '¿Quién trae el pan dulce?', 'Me encantan las luces.', '¡Pásame el abrigo!',
  '¿Dónde se habrá metido Doña Pura?', 'Hoy no se queda nadie solo.', '¡Qué bonita está la calle!', 'Mira la Estrella.', 'Otro villancico, por favor.',
];

// The street's loudspeaker and the neighbourhood radio during the night.
export const ANNOUNCEMENTS = [
  'Radio Barrio: buenas noches y feliz Nochebuena. En la acera de los pares, nieve toda la noche; en la de los impares, veintiocho grados y cielo despejado.',
  'Megafonía de la comisión: la cena de la calle empieza a las once en la mesa larga. Cada casa trae un plato y una silla.',
  'Megafonía de la comisión: el coro de la calle canta a las once menos veinte en el atrio. Se buscan voces graves.',
  'Radio Barrio: los comercios del barrio cierran hoy a las siete. Quien tenga que comprar turrón, que se dé prisa.',
  'Megafonía de la comisión: por favor, no crucen la raya del medio con los abrigos puestos. Es para la foto.',
  'Radio Barrio: recordamos que la Estrella de la plaza cuelga ahí desde 1951. Esta noche, todos atentos a las doce.',
  'Megafonía de la comisión: se ha encontrado un gorro de Papá Noel en la acera del verano. Pasen a buscarlo por la casa 2.',
  'Radio Barrio: para quien se lo pregunte, la Nochevieja se celebra el treinta y uno. Hoy, solo Nochebuena.',
];

// ------------------------------------------------------------------ colliders
const box = (x0, z0, x1, z1) => ({ x0: Math.min(x0, x1), x1: Math.max(x0, x1), z0: Math.min(z0, z1), z1: Math.max(z0, z1) });
export function footprint(item) {
  const turned = item.rot === 1 || item.rot === 3;
  const w = turned ? item.d : item.w, d = turned ? item.w : item.d;
  return box(item.x - w / 2, item.z - d / 2, item.x + w / 2, item.z + d / 2);
}
export function wallBox([x0, z0, x1, z1, kind]) {
  const h = kind === 'fence' ? 0.08 : WALL / 2;
  return x0 === x1 ? box(x0 - h, z0, x1 + h, z1) : box(x0, z0 - h, x1, z1 + h);
}

const NOT_SOLID = new Set(['pinata']);
const TALL = new Set(['house', 'church', 'screen', 'van', 'pine']);
// How high you stand after jumping onto something (Space).
const TOPS = { parcels: 0.5, chair: 0.46, dog: 0.3, steps: 0.36, choctable: 0.8, grill: 0.9, longtable: 0.8, bench: 0.45, fountain: 0.7, firecrates: 0.6, stand: 1.1, snowman: 1.5 };
export function topOf(item) { return TOPS[item.type] ?? null; }

export function cameraBlockers() {
  return [...WALLS.filter((w) => w[4] === 'wall').map(wallBox), ...FURNITURE.filter((f) => TALL.has(f.type) && f.type !== 'pine').map(footprint)];
}

function scenePeople() {
  return SCENES.flatMap((s) => [s.npc, ...(s.extras ?? [])]);
}
export function solidsFor() {
  const walls = WALLS.map((w) => ({ ...wallBox(w), prop: w[4] }));
  const things = FURNITURE.filter((f) => f.solid !== false && !NOT_SOLID.has(f.type)).map((f) => ({ ...footprint(f), ...(topOf(f) != null ? { top: topOf(f) } : {}), prop: f.type }));
  const people = scenePeople().map((p) => ({ ...box(p.x - 0.3, p.z - 0.3, p.x + 0.3, p.z + 0.3), person: true }));
  return [...walls, ...things, ...people];
}

// The white circle under the player, if any.
export function spotAt(x, z, radius = SPOT_RADIUS) {
  let best = null, distance = radius;
  for (const scene of SCENES) {
    const d = Math.hypot(scene.spot.x - x, scene.spot.z - z);
    if (d < distance) { distance = d; best = scene.id; }
  }
  return best;
}

// The closest circle not played yet.
export function nextSpot(x, z, done = []) {
  let best = null, distance = Infinity;
  for (const scene of SCENES) {
    if (done.includes(scene.id)) continue;
    const d = Math.hypot(scene.spot.x - x, scene.spot.z - z);
    if (d < distance) { distance = d; best = scene; }
  }
  return best;
}

// Where the player stands when a scene opens: in the circle, facing the person.
export function sceneFraming(scene) {
  const dx = scene.npc.x - scene.spot.x, dz = scene.npc.z - scene.spot.z;
  return { x: scene.spot.x, z: scene.spot.z, heading: Math.atan2(dx, dz) };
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
  { id: 'raya', x: 0, z: 40.0, r: 1.2, title: 'La raya blanca', intro: 'A un lado, copos de nieve; al otro, una polilla que vuela hacia una farola.', themes: ['naturaleza', 'tiempo'] },
  { id: 'fuente', x: 6.4, z: -53.6, r: 1.2, title: 'La fuente de la plaza', intro: 'Media fuente congelada, media con agua tibia. Hay monedas en las dos mitades.', themes: ['historia', 'tiempo'] },
  { id: 'pantalla', x: 0, z: -60.4, r: 1.2, title: 'La pantalla grande', intro: 'Todavía apagada. A medianoche pasarán los deseos de profesores y estudiantes.', themes: ['familia', 'tiempo'] },
  { id: 'iglesia', x: -10.0, z: -58.4, r: 1.2, title: 'La puerta de la iglesia', intro: 'Una corona de ramas en la puerta y un cartel: «Misa del Gallo a medianoche».', themes: ['historia', 'familia'] },
  { id: 'entrada', x: -4.0, z: 60.0, r: 1.2, title: 'El cartel de la calle', intro: '«Calle de la Estrella». Debajo, alguien ha pegado una pegatina: «Aquí nieva a la izquierda».', themes: ['historia', 'naturaleza'] },
];
