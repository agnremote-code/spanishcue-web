// Almacenes Ferrer · the great department store of Valdeluz (1924) as plain
// data, on five floors round the atrium. Down on the ground floor ('baja'):
// the street with the queue and the main windows to the south, the brass
// doors, perfume, shoes and bags to the west, the customer-service desk and
// the returns window to the east, the grand piano and the foot of the brass
// escalators in the atrium. 'primera': women's fashion (west), men's fashion
// and the self-checkouts (east), the fitting rooms (north). 'segunda': home
// and furniture (west), electronics and the wall of televisions (east).
// 'tercera': toys and the train layout (west), the stockroom (east), the
// staff canteen (north). 'azotea': the Café Mirador over the city, the
// stained-glass dome in the middle, the parapet. The escalators join one
// floor to the next (LIFTS); the panoramic lift in the north-east corner
// joins the ground floor and the roof. Units are metres: x grows to the
// east, z grows to the south, y is up; a heading of 0 faces +z. On every
// floor y is measured from its own floor; the renderer lifts it by yOf().
// The renderer (rebajas3d.ts, World3D.tsx) only draws what is here, so
// movement, the circles and «nobody inside an object» are tested without WebGL.
import { STORY } from './story.mjs';

export const WALL = 0.3;
export const FLOORS = ['baja', 'primera', 'segunda', 'tercera', 'azotea'];
export const FLOOR_H = 5;
export const yOf = (floor = 'baja') => Math.max(0, FLOORS.indexOf(floor)) * FLOOR_H;
export const FLOOR_NAMES = { baja: 'Planta baja', primera: 'Primera planta', segunda: 'Segunda planta', tercera: 'Tercera planta', azotea: 'La azotea' };

// The building, the street in front of it (ground floor only), the atrium.
export const BUILDING = { x0: -20, x1: 20, z0: -16, z1: 16 };
export const STREET = { x0: -20, x1: 20, z0: 16, z1: 34 };
export const ATRIUM = { x0: -6, x1: 6, z0: -5, z1: 5 };
export const DOME = { x0: -6, x1: 6, z0: -5, z1: 5, top: 4.2 };
const BAJA_BOUNDS = { minX: -19.6, maxX: 19.6, minZ: -15.6, maxZ: 33.6 };
const UPPER_BOUNDS = { minX: -19.6, maxX: 19.6, minZ: -15.6, maxZ: 15.6 };
export const BOUNDS = BAJA_BOUNDS;
export const boundsFor = (floor = 'baja') => (floor === 'baja' ? BAJA_BOUNDS : UPPER_BOUNDS);

// Half past nine: you start behind the customer-service desk, facing the shop floor.
export const SPAWN = { x: 15, z: -4.2, heading: 0, floor: 'baja' };

// Rooms and zones.
export const DOOR = { x0: -3, x1: 3, z: 16 };
export const WINDOWS = [{ x0: -17, x1: -5, z0: 14.4, z1: 15.8 }, { x0: 5, x1: 17, z0: 14.4, z1: 15.8 }];
export const LIFT_SHAFT = { x0: 14, x1: 17, z0: -16, z1: -13 };
export const STOCKROOM = { x0: 8, x1: 20, z0: -16, z1: 2 };
export const CANTEEN = { x0: -6, x1: 8, z0: -16, z1: -9 };
export const CAFE = { x0: -19, x1: -4, z0: 6, z1: 16 };
// The escalators: three flights, each in the atrium, each one floor.
export const ESCALATORS = [
  { id: 't0', from: 'baja', to: 'primera', x0: -4.6, x1: -1.6, z0: -5, z1: 5, up: 'north' },
  { id: 't1', from: 'primera', to: 'segunda', x0: 1.6, x1: 4.6, z0: -5, z1: 5, up: 'south' },
  { id: 't2', from: 'segunda', to: 'tercera', x0: -4.6, x1: -1.6, z0: -5, z1: 5, up: 'north' },
];
export const COLUMNS = [[-6.4, -5.4], [6.4, -5.4], [-6.4, 5.4], [6.4, 5.4], [-13, -5.4], [13, -5.4], [-13, 5.4], [13, 5.4]];

// How high the camera may rise: under each floor's ceiling, higher in the
// atrium of the ground floor and on the roof.
export function ceilingAt(x, z, floor = 'baja') {
  if (floor === 'azotea') return x > CAFE.x0 && x < CAFE.x1 && z > CAFE.z0 && z < CAFE.z1 ? 3.8 : 14;
  if (floor === 'baja' && z > BUILDING.z1) return 14;
  if (x > ATRIUM.x0 && x < ATRIUM.x1 && z > ATRIUM.z0 && z < ATRIUM.z1) return 18;
  return FLOOR_H - 0.6;
}
export const jumpSpeedFor = (x, z, floor = 'baja') => (ceilingAt(x, z, floor) < 6 ? 5.4 : 7.6);

// ------------------------------------------------------------------ sectors
const S = (floor, id, name, x0, z0, x1, z1, sound) => ({ floor, id, name, x0, z0, x1, z1, sound });
export const SECTORS = [
  S('baja', 'calle', 'La calle y la cola', -20, 16, 20, 34, 'street'),
  S('baja', 'puerta', 'La puerta principal', -5, 10, 5, 16, 'hall'),
  S('baja', 'zapateria', 'La zapatería', -20, 2, -8, 14, 'shop'),
  S('baja', 'bolsos', 'Bolsos y complementos', -20, -16, -8, 2, 'shop'),
  S('baja', 'perfumeria', 'La perfumería', -8, 6, -5, 14, 'shop'),
  S('baja', 'devoluciones', 'La ventanilla de devoluciones', 8, 4, 20, 14, 'desk'),
  S('baja', 'atencion', 'Atención al cliente', 8, -16, 20, 4, 'desk'),
  S('baja', 'atrio', 'El atrio, bajo la cúpula', -8, -16, 8, 10, 'atrium'),
  S('primera', 'probadores', 'Los probadores', -8, -16, 6, -9, 'shop'),
  S('primera', 'mujer', 'Moda mujer', -20, -16, -6, 16, 'shop'),
  S('primera', 'hombre', 'Moda hombre', 6, -16, 20, 16, 'shop'),
  S('primera', 'balcon1', 'Los balcones del atrio', -6, -16, 6, 16, 'atrium'),
  S('segunda', 'hogar', 'Hogar y muebles', -20, -16, -6, 16, 'shop'),
  S('segunda', 'electronica', 'Electrónica', 6, -16, 20, 16, 'tech'),
  S('segunda', 'balcon2', 'Los balcones del atrio', -6, -16, 6, 16, 'atrium'),
  S('tercera', 'comedor', 'El comedor del personal', -6, -16, 8, -9, 'canteen'),
  S('tercera', 'almacen', 'El almacén', 8, -16, 20, 2, 'stock'),
  S('tercera', 'juguetes', 'Juguetes', -20, -16, -6, 16, 'toys'),
  S('tercera', 'balcon3', 'Los balcones del atrio', -6, -9, 20, 16, 'atrium'),
  S('azotea', 'cafe', 'El Café Mirador', -20, 5, -4, 16, 'cafe'),
  S('azotea', 'azotea', 'La azotea', -20, -16, 20, 16, 'roof'),
];
export const sectorAt = (x, z, floor = 'baja') => SECTORS.find((s) => s.floor === floor && x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1) ?? null;

// ------------------------------------------------------------------ walls
// Segments [x0, z0, x1, z1, kind, floor]. The outer walls are the bounds;
// the front wall of the ground floor has the brass doors between x -3 and 3.
const W = (x0, z0, x1, z1, kind, floor) => [x0, z0, x1, z1, kind, floor];
export const WALLS = [
  W(-20, 16, -3, 16, 'stone', 'baja'), W(3, 16, 20, 16, 'stone', 'baja'),
  // The stockroom (door z -9…-6.5) and the staff canteen (door x -1…1.5).
  W(8, -16, 8, -9, 'plaster', 'tercera'), W(8, -6.5, 8, 2, 'plaster', 'tercera'), W(8, 2, 20, 2, 'plaster', 'tercera'),
  W(-6, -9, -1, -9, 'plaster', 'tercera'), W(1.5, -9, 8, -9, 'plaster', 'tercera'), W(-6, -16, -6, -9, 'plaster', 'tercera'),
];
export const DOORS = [
  { floor: 'baja', x: 0, z: 16.2, w: 6, label: 'ALMACENES FERRER · 1924', face: 'south' },
  { floor: 'tercera', x: 8, z: -7.75, w: 2.5, label: 'ALMACÉN · SOLO PERSONAL', face: 'west' },
  { floor: 'tercera', x: 0.25, z: -9, w: 2.5, label: 'COMEDOR DEL PERSONAL', face: 'south' },
];

// The escalators and the panoramic lift: stand in the amber circle and you
// ride to the next floor.
const UP = Math.PI, DOWN = 0;
export const LIFTS = [
  { id: 'subir-1', floor: 'baja', x: -2.4, z: 6.4, to: 'primera', label: 'Subir a la primera planta', arrive: { x: -2.4, z: -6.6, heading: UP } },
  { id: 'bajar-0', floor: 'primera', x: -3.8, z: -6.4, to: 'baja', label: 'Bajar a la planta baja', arrive: { x: -4.6, z: 7.4, heading: DOWN } },
  { id: 'subir-2', floor: 'primera', x: 2.4, z: -6.4, to: 'segunda', label: 'Subir a la segunda planta', arrive: { x: 2.4, z: 6.8, heading: DOWN } },
  { id: 'bajar-1', floor: 'segunda', x: 3.8, z: 6.4, to: 'primera', label: 'Bajar a la primera planta', arrive: { x: 4.6, z: -7.4, heading: UP } },
  { id: 'subir-3', floor: 'segunda', x: -2.4, z: 6.4, to: 'tercera', label: 'Subir a la tercera planta', arrive: { x: -2.4, z: -6.6, heading: UP } },
  { id: 'bajar-2', floor: 'tercera', x: -3.8, z: -6.4, to: 'segunda', label: 'Bajar a la segunda planta', arrive: { x: -4.6, z: 7.4, heading: DOWN } },
  { id: 'ascensor-subir', floor: 'baja', x: 15.5, z: -12, to: 'azotea', label: 'Ascensor panorámico: a la azotea', arrive: { x: 15.5, z: -10.4, heading: DOWN } },
  { id: 'ascensor-bajar', floor: 'azotea', x: 13.6, z: -12, to: 'baja', label: 'Ascensor panorámico: a la planta baja', arrive: { x: 13.2, z: -10, heading: DOWN } },
];
export const LIFT_RADIUS = 0.9;
export function liftAt(x, z, floor = 'baja') {
  return LIFTS.find((l) => l.floor === floor && Math.hypot(l.x - x, l.z - z) < LIFT_RADIUS) ?? null;
}

// ------------------------------------------------------------------ furniture
// { floor, type, x, z, w, d, rot } — w along x, d along z before `rot`
// quarter turns (rot 0: the front of a chair faces +z).
const F = (floor, type, x, z, w, d, rot = 0, extra = {}) => ({ floor, type, x, z, w, d, rot, ...extra });
const box2 = (floor, type, r, extra = {}) => F(floor, type, (r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2, r.x1 - r.x0, r.z1 - r.z0, 0, extra);
const INDOOR = ['baja', 'primera', 'segunda', 'tercera'];
export const FURNITURE = [
  // ---- every floor: the panoramic lift, the columns round the atrium.
  ...FLOORS.map((f) => box2(f, 'liftshaft', LIFT_SHAFT)),
  ...INDOOR.flatMap((f) => COLUMNS.map(([x, z]) => F(f, 'column', x, z, 0.5, 0.5))),
  // The atrium: open to the dome above the ground floor; on the upper floors
  // a brass balustrade round the void, with the escalators inside it.
  ...['primera', 'segunda', 'tercera'].map((f) => box2(f, 'void', ATRIUM)),
  ...ESCALATORS.map((e) => box2(e.from, 'escalator', e, { id: e.id, up: e.up, to: e.to })),
  // ---- the street: the windows, lamp posts, the queue barrier.
  ...WINDOWS.map((w) => box2('baja', 'window', w)),
  F('baja', 'lamp', -18, 30, 0.4, 0.4), F('baja', 'lamp', 18, 30, 0.4, 0.4), F('baja', 'lamp', -8, 30, 0.4, 0.4), F('baja', 'lamp', 8, 30, 0.4, 0.4),
  F('baja', 'bench', -15, 31.6, 2.2, 0.6), F('baja', 'bench', 14, 31.6, 2.2, 0.6),
  F('baja', 'stanchion', 19.0, 17.2, 0.3, 0.3), F('baja', 'stanchion', 19.0, 19.6, 0.3, 0.3),
  // ---- the ground floor: perfume, shoes, bags, the desks, the piano.
  F('baja', 'perfume', -6, 10, 2.4, 1.2),
  F('baja', 'shoewall', -19.55, 7.5, 0.7, 10),
  F('baja', 'shoebench', -14, 9, 2.2, 0.5), F('baja', 'shoebench', -14, 4.6, 2.2, 0.5),
  F('baja', 'shoetable', -10, 12.6, 2.0, 1.0),
  F('baja', 'bagwall', -19.55, -6, 0.7, 12),
  F('baja', 'display', -14, -4, 2.4, 1.2), F('baja', 'display', -14, -9, 2.4, 1.2), F('baja', 'display', -10, -12.6, 2.4, 1.2),
  F('baja', 'counter', 15, -2, 6, 1.0, 0, { label: 'ATENCIÓN AL CLIENTE' }),
  F('baja', 'counter', 15, 8, 6, 1.0, 0, { label: 'DEVOLUCIONES' }),
  F('baja', 'wrapdesk', 9, -9, 2, 1.0),
  F('baja', 'piano', 3.6, -1.2, 1.6, 2.2),
  F('baja', 'pianobench', 3.6, 0.6, 1.0, 0.4),
  F('baja', 'saletable', 3.6, 1.9, 1.6, 0.9, 0, { label: 'TODO A 5 €' }),
  F('baja', 'plant', -7.4, -14.8, 0.7, 0.7), F('baja', 'plant', 7.4, -14.8, 0.7, 0.7),
  // ---- the first floor: rails of clothes, mannequins, fitting rooms, the self-checkouts.
  ...[[-16, -10], [-16, -6], [-16, -2], [-16, 6], [-16, 10], [-10, -10], [-10, -6], [-10, 9], [-16, 13.6]].map(([x, z]) => F('primera', 'rack', x, z, 1.8, 0.5, 0, { tone: 'women' })),
  F('primera', 'mannequin', -8, 12.6, 0.5, 0.5), F('primera', 'mannequin', -12.6, 13.8, 0.5, 0.5),
  ...[-7, -5, -3, -1, 3].map((x) => F('primera', 'cabin', x, -14.7, 1.8, 2.6)),
  // Jacinto's cabin: the curtain is drawn and he will not come out. The box is
  // drawn whole but only its walls and curtain are solid, so he stands inside
  // the free space, half hidden, his voice coming from behind the velvet.
  F('primera', 'cabin', 1, -14.7, 1.8, 2.6, 0, { closed: true, solid: false }),
  F('primera', 'cabinpart', 1, -15.96, 1.8, 0.08), F('primera', 'cabinpart', 1, -13.45, 1.8, 0.1),
  F('primera', 'cabinpart', 0.14, -14.7, 0.08, 2.6), F('primera', 'cabinpart', 1.86, -14.7, 0.08, 2.6),
  F('primera', 'mirror', -4.2, -12.8, 1.2, 0.2),
  ...[[16, -10], [16, -6], [16, 6], [16, 10], [10, 10], [10, 13.6]].map(([x, z]) => F('primera', 'rack', x, z, 1.8, 0.5, 0, { tone: 'men' })),
  F('primera', 'shirttable', 12, -8, 2, 1.2),
  F('primera', 'selfcheckout', 12, 2, 1.0, 0.8), F('primera', 'selfcheckout', 13.4, 2, 1.0, 0.8), F('primera', 'selfcheckout', 14.8, 2, 1.0, 0.8),
  F('primera', 'mannequin', 8, -12.6, 0.5, 0.5),
  // ---- the second floor: sofas, armchairs, beds, lamps; the televisions.
  F('segunda', 'sofa', -12, 2, 2.4, 1.0, 0, { tone: '#8a8c90' }),
  F('segunda', 'sofa', -16, -6, 2.4, 1.0, 0, { tone: '#6a4a3a' }),
  F('segunda', 'sofa', -10, -8.4, 2.4, 1.0, 2, { tone: '#3a5a6a' }),
  F('segunda', 'armchair', -15, 8, 0.9, 0.9, 0, { tone: '#a02a2a' }), F('segunda', 'armchair', -12.4, 9.6, 0.9, 0.9, 0, { tone: '#c8a060' }),
  F('segunda', 'bed', -15, -12.6, 2.0, 2.2),
  F('segunda', 'rug', -12, 4.0, 3.2, 2.0, 0, { solid: false }),
  F('segunda', 'floorlamp', -18.6, 2, 0.4, 0.4), F('segunda', 'floorlamp', -9.0, 12.8, 0.4, 0.4),
  F('segunda', 'tvwall', 19.5, 0, 0.6, 14),
  F('segunda', 'techtable', 12, -6, 2.4, 1.2), F('segunda', 'techtable', 12, 6, 2.4, 1.2),
  F('segunda', 'tripod', 14.6, 3.0, 0.4, 0.4),
  // ---- the third floor: toys, the train layout, the stockroom, the canteen.
  F('tercera', 'trainlayout', -13, 2, 4, 2.4),
  F('tercera', 'toyshelf', -19.55, 0, 0.7, 12),
  F('tercera', 'toycounter', -8.5, -8, 3, 0.9),
  F('tercera', 'toytable', -14, -8.8, 2.0, 1.2), F('tercera', 'toytable', -14, 10.6, 2.0, 1.2),
  F('tercera', 'returns', 13, -8, 2.4, 1.2),
  F('tercera', 'cage', 18.6, -6, 1.6, 5.0), F('tercera', 'cage', 11, -14.4, 3.0, 1.6),
  F('tercera', 'pallet', 17.6, -0.6, 2.0, 1.4), F('tercera', 'pallet', 10.4, -0.6, 2.0, 1.4),
  F('tercera', 'canteentable', -3, -12.5, 1.6, 0.8), F('tercera', 'canteentable', 4, -12.5, 1.6, 0.8),
  F('tercera', 'chair', 4, -11.6, 0.5, 0.5, 2), F('tercera', 'chair', -3, -11.6, 0.5, 0.5, 2), F('tercera', 'chair', -3, -13.4, 0.5, 0.5),
  F('tercera', 'canteencounter', 1, -15.4, 5, 0.8),
  // ---- the roof: the dome, the café, planters.
  box2('azotea', 'dome', DOME),
  F('azotea', 'barcounter', -16, 8, 0.9, 4),
  ...[[-10, 13.8], [-13, 13.8], [-7, 13.8], [-10, 10], [-7, 10]].map(([x, z]) => F('azotea', 'cafetable', x, z, 0.8, 0.8)),
  F('azotea', 'cafechair', -10, 13.0, 0.5, 0.5), F('azotea', 'cafechair', -13, 13.0, 0.5, 0.5), F('azotea', 'cafechair', -7, 13.0, 0.5, 0.5),
  F('azotea', 'cafechair', -10, 9.2, 0.5, 0.5), F('azotea', 'cafechair', -7, 9.2, 0.5, 0.5),
  F('azotea', 'planter', 10, 10, 1.6, 0.8), F('azotea', 'planter', 14, 10, 1.6, 0.8), F('azotea', 'planter', 10, -6, 1.6, 0.8),
  F('azotea', 'telescope', 4, 14.8, 0.5, 0.5),
];

// ------------------------------------------------------------------ people
const L = (skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras = [], extra = {}) =>
  ({ skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras, ...extra });
// Winter clothes for the customers; black and navy for the staff of Ferrer.
export const LOOKS = {
  begona: L('#e2b896', 'adult', 'f', 'bob', '#4a3020', 'suit', '#1f2a44', 'skirt', '#1f2a44', ['earrings'], { seed: 61 }),
  anselmo: L('#a8724e', 'old', 'm', 'cap', '#c8c8c8', 'coat', '#4a3a2a', 'pants', '#2a2a30', ['scarf'], { seed: 62 }),
  ramiro: L('#c48f69', 'adult', 'm', 'short', '#5a5a5a', 'uniform', '#1a2030', 'pants', '#1a2030', ['mustache'], { seed: 63 }),
  lucia: L('#e8c0a0', 'adult', 'f', 'long', '#8a5a30', 'coat', '#8a2a3a', 'jeans', '#24304a', ['earrings', 'handbag'], { seed: 64 }),
  engracia: L('#e8c0a0', 'elderly', 'f', 'bun', '#e0e0e0', 'coat', '#5a4a6a', 'skirt', '#2a2a30', ['earrings'], { seed: 65 }),
  joel: L('#b9825c', 'young', 'm', 'short', '#120d0b', 'apron', '#2a2a2a', 'pants', '#1a1a22', [], { seed: 66 }),
  fermin: L('#c99468', 'elderly', 'm', 'bald', '#d8d8d8', 'suit', '#3a3a40', 'pants', '#3a3a40', ['box'], { seed: 67 }),
  maite: L('#e2b896', 'adult', 'f', 'curly', '#3a2416', 'coat', '#c87a2a', 'pants', '#2a2a30', ['handbag'], { seed: 68 }),
  marisa: L('#c99468', 'adult', 'f', 'ponytail', '#1a1210', 'coat', '#2a2a2a', 'jeans', '#24304a', [], { seed: 69, build: 'slim' }),
  paloma: L('#e8c0a0', 'adult', 'f', 'bob', '#a05a2a', 'sweater', '#c8a8d0', 'skirt', '#3a2a4a', ['earrings'], { seed: 70, build: 'heavy' }),
  jacinto: L('#e2b896', 'adult', 'm', 'short', '#2a2016', 'suit', '#3a4050', 'pants', '#3a4050', [], { seed: 71, build: 'heavy' }),
  pilar: L('#c48f69', 'adult', 'f', 'bun', '#8a8a8a', 'uniform', '#1a1a22', 'skirt', '#1a1a22', ['earrings'], { seed: 72 }),
  hugo: L('#a8724e', 'teen', 'm', 'curly', '#120d0b', 'hoodie', '#2a4a7a', 'jeans', '#24304a', ['headphones'], { seed: 73, build: 'slim' }),
  gonzalo: L('#c99468', 'adult', 'm', 'short', '#3a3a3a', 'sweater', '#5a6a4a', 'pants', '#2a2a30', ['beard'], { seed: 74 }),
  nerea: L('#e8c0a0', 'young', 'f', 'long', '#2a1a12', 'coat', '#c8b8a0', 'jeans', '#24304a', ['earrings'], { seed: 75 }),
  andres: L('#c48f69', 'young', 'm', 'short', '#1a1210', 'jacket', '#3a5a3a', 'jeans', '#24304a', ['beard'], { seed: 76 }),
  vera: L('#b9825c', 'young', 'f', 'long', '#120d0b', 'jacket', '#e8a0c0', 'pants', '#1a1a22', ['earrings', 'phone'], { seed: 77, build: 'slim' }),
  alba: L('#e2b896', 'child', 'f', 'braids', '#5a3a1a', 'coat', '#e04a5a', 'pants', '#2a2a40', [], { seed: 78 }),
  ruben: L('#e2b896', 'adult', 'm', 'short', '#4a3020', 'coat', '#2a4a7a', 'jeans', '#24304a', [], { seed: 79 }),
  yolanda: L('#6a4430', 'adult', 'f', 'braids', '#120d0b', 'uniform', '#2a3a5a', 'pants', '#2a3a5a', ['earrings'], { seed: 80, build: 'athletic' }),
  teo: L('#e8c0a0', 'elderly', 'm', 'bald', '#e8e8e8', 'suit', '#1a1a1a', 'pants', '#1a1a1a', ['mustache'], { seed: 81, build: 'slim' }),
  bruno: L('#e2b896', 'young', 'm', 'buzz', '#2a1a12', 'uniform', '#3a4a5a', 'pants', '#2a3040', [], { seed: 82 }),
};
const face = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);

const PLACES = {
  // ---- the street and the ground floor
  apertura: { spot: { x: -11, z: 19.6 }, npc: { x: -11, z: 17.3 }, pose: 'point', mood: 'worried', look: LOOKS.begona },
  cola: { spot: { x: 4.4, z: 21.2 }, npc: { x: 4.4, z: 18.4 }, pose: 'arms', mood: 'neutral', look: LOOKS.anselmo },
  puertas: { spot: { x: 1.0, z: 10.6 }, npc: { x: 2.6, z: 13.2 }, pose: 'stand', mood: 'surprised', look: LOOKS.ramiro,
    extras: [{ x: -0.6, z: 12.8, pose: 'wave', mood: 'smile', look: LOOKS.lucia }] },
  zapatos: { spot: { x: -11, z: 9.6 }, npc: { x: -11, z: 7.0 }, pose: 'carry', mood: 'worried', look: LOOKS.fermin },
  bolsos: { spot: { x: -11.5, z: 0.4 }, npc: { x: -11.5, z: -2.2 }, pose: 'carry', mood: 'worried', look: LOOKS.maite },
  jersey: { spot: { x: 14.5, z: 12.4 }, npc: { x: 14.5, z: 9.8 }, pose: 'arms', mood: 'sad', look: LOOKS.hugo },
  reyes: { spot: { x: 14, z: 2.4 }, npc: { x: 14, z: -0.2 }, pose: 'phone', mood: 'smile', look: LOOKS.gonzalo },
  // Don Teo at the keyboard, on the piano bench, his back to the atrium.
  piano: { spot: { x: 5.8, z: 2.4 }, npc: { x: 3.6, z: 0.65, heading: Math.PI, seat: true }, pose: 'sit', mood: 'smile', look: LOOKS.teo },
  // ---- the first floor
  abrigo: { floor: 'primera', spot: { x: -11.7, z: 4.9 }, npc: { x: -11.0, z: 2.4, heading: -Math.PI / 2 }, pose: 'carry', mood: 'angry', look: LOOKS.marisa,
    extras: [{ x: -12.4, z: 2.4, heading: Math.PI / 2, pose: 'carry', mood: 'furious', look: LOOKS.paloma }] },
  probador: { floor: 'primera', spot: { x: 1.0, z: -9.8 }, npc: { x: 1.42, z: -14.5, heading: 0 }, pose: 'hands-up', mood: 'worried', look: LOOKS.jacinto },
  caja: { floor: 'primera', spot: { x: 13.4, z: -1.8 }, npc: { x: 13.4, z: 0.6 }, pose: 'point', mood: 'laugh', look: LOOKS.pilar },
  // ---- the second floor
  sofa: { floor: 'segunda', spot: { x: -12, z: 6.0 }, npc: { x: -12, z: 3.5 }, pose: 'arms', mood: 'surprised', look: LOOKS.nerea,
    extras: [{ x: -10.3, z: 2.4, heading: -Math.PI / 2, pose: 'crouch', mood: 'worried', look: LOOKS.andres }] },
  haul: { floor: 'segunda', spot: { x: 13.4, z: 2.6 }, npc: { x: 15.8, z: 1.4 }, pose: 'phone', mood: 'smile', look: LOOKS.vera },
  // ---- the third floor
  juguetes: { floor: 'tercera', spot: { x: -8.5, z: -4.2 }, npc: { x: -8.5, z: -6.6 }, pose: 'point', mood: 'neutral', look: LOOKS.alba,
    extras: [{ x: -13, z: 4.0, heading: Math.PI, pose: 'arms', mood: 'smitten', look: LOOKS.ruben }] },
  almacen: { floor: 'tercera', spot: { x: 11, z: -3.0 }, npc: { x: 13.2, z: -4.4 }, pose: 'arms', mood: 'worried', look: LOOKS.yolanda },
  comedor: { floor: 'tercera', spot: { x: 4, z: -10.1 }, npc: { x: 4, z: -11.6, heading: Math.PI, seat: true }, pose: 'sit', mood: 'sad', look: LOOKS.bruno },
  // ---- the roof: Doña Engracia at table seven, facing the cathedral.
  cafe: { floor: 'azotea', spot: { x: -10, z: 11.2 }, npc: { x: -10, z: 12.95, heading: 0, seat: true }, pose: 'sit', mood: 'smile', look: LOOKS.engracia,
    extras: [{ x: -8.5, z: 12.2, pose: 'carry', mood: 'worried', look: LOOKS.joel }] },
  // ---- two o'clock under the dome: Begoña reads the book, Pilar says goodbye.
  cierre: { spot: { x: 1.0, z: 8.0 }, npc: { x: 0.6, z: 5.6 }, pose: 'read', mood: 'smile', look: LOOKS.begona,
    extras: [{ x: 2.2, z: 5.8, pose: 'wave', mood: 'love', look: LOOKS.pilar }] },
};
for (const p of Object.values(PLACES)) {
  if (p.npc.heading == null) p.npc.heading = face(p.npc, p.spot);
  for (const e of p.extras ?? []) if (e.heading == null) e.heading = face(e, p.spot);
}

export const SCENES = STORY.map((story) => ({ ...story, ...PLACES[story.id], floor: story.floor }));
export const SCENE_IDS = SCENES.map((s) => s.id);
export const sceneById = (id) => SCENES.find((s) => s.id === id);
export const SPOT_RADIUS = 1.1;

// ------------------------------------------------------------------ the guests
// Seventeen people who stay put and talk to you (E): see invitados.mjs (same order).
export const CROWD = [
  { floor: 'baja', x: 5.7, z: 18.4, heading: 0, pose: 'arms', mood: 'smile' }, // Remedios, second in the queue
  { floor: 'baja', x: -15, z: 22.4, heading: 0.6, pose: 'phone', mood: 'neutral' }, // Edu, courier
  { floor: 'baja', x: -6.2, z: 17.4, heading: Math.PI, pose: 'point', mood: 'worried' }, // Chelo, window dresser
  { floor: 'baja', x: -6, z: 11.7, heading: 0, pose: 'hands-up', mood: 'smile' }, // Íñigo, perfume
  { floor: 'baja', x: -16.6, z: 6.6, heading: 1.4, pose: 'crouch', mood: 'smile' }, // Leandro, shoes
  { floor: 'baja', x: 9, z: -10.4, heading: 0, pose: 'cook', mood: 'smile' }, // Amparo, gift wrap
  { floor: 'baja', x: -5.6, z: 5.8, heading: 0.4, pose: 'arms', mood: 'neutral' }, // Nicanor, escalators
  { floor: 'baja', x: 4.8, z: -4.2, heading: 0.6, pose: 'phone', mood: 'surprised' }, // Flor, tourist
  { floor: 'primera', x: -13, z: -8, heading: 1.2, pose: 'carry', mood: 'worried' }, // Sagrario
  { floor: 'primera', x: -4.2, z: -11.4, heading: 0, pose: 'point', mood: 'neutral' }, // Germán, tailor
  { floor: 'primera', x: 12, z: -9.4, heading: Math.PI, pose: 'cook', mood: 'sleepy' }, // Olivia, folds T-shirts
  { floor: 'segunda', x: -15, z: 8, heading: 0, pose: 'sit', seat: true, mood: 'smile' }, // Fausto, red armchair
  { floor: 'segunda', x: 12, z: -7.4, heading: 0, pose: 'phone', mood: 'neutral' }, // Wendy, electronics
  { floor: 'tercera', x: -10.4, z: 4.4, heading: -1.2, pose: 'wave', mood: 'laugh' }, // Benjamín, toys
  { floor: 'tercera', x: 1, z: -14.4, heading: 0, pose: 'cook', mood: 'smile' }, // Rocío, canteen
  { floor: 'azotea', x: 0, z: 6.3, heading: Math.PI, pose: 'crouch', mood: 'neutral' }, // Isidro, the dome
  { floor: 'azotea', x: -13, z: 12.95, heading: 0, pose: 'sit', seat: true, mood: 'smile' }, // Carmela, postcards
];

// Shoppers and staff who do not stop to talk (their circles are charlas).
// `queue`: in the queue outside before ten; `shop`: inside from ten.
const Q = (x, mood) => ({ floor: 'baja', x, z: 18.4, heading: -Math.PI / 2, pose: 'stand', mood, queue: true });
export const FILLERS = [
  ...[7.0, 8.1, 9.3, 10.4, 11.6, 12.7, 13.9, 15.0, 16.2, 17.4].map((x, i) => Q(x, ['neutral', 'sleepy', 'smile', 'worried', 'laugh'][i % 5])),
  ...[7.6, 9.8, 12.2, 14.4, 16.8].map((x, i) => ({ floor: 'baja', x, z: 19.6, heading: -Math.PI / 2, pose: i % 2 ? 'phone' : 'arms', mood: 'neutral', queue: true })),
  // Ground floor.
  { floor: 'baja', x: -13.8, z: 9.0, heading: 0, pose: 'sit', seat: true, mood: 'smile', shop: true },
  { floor: 'baja', x: -14.6, z: 4.6, heading: 0, pose: 'sit', seat: true, mood: 'neutral', shop: true },
  { floor: 'baja', x: -14, z: -5.2, heading: 0, pose: 'phone', mood: 'neutral', shop: true },
  { floor: 'baja', x: -12.4, z: -9, heading: -Math.PI / 2, pose: 'carry', mood: 'smile', shop: true },
  { floor: 'baja', x: -4.4, z: 10.4, heading: -1.6, pose: 'stand', mood: 'love', shop: true },
  { floor: 'baja', x: 13, z: 9.8, heading: Math.PI, pose: 'carry', mood: 'worried', shop: true },
  { floor: 'baja', x: 16.4, z: 9.8, heading: Math.PI, pose: 'arms', mood: 'angry', shop: true },
  { floor: 'baja', x: 16.6, z: -0.2, heading: Math.PI, pose: 'phone', mood: 'neutral', shop: true },
  { floor: 'baja', x: 6.4, z: -3.8, heading: Math.PI, pose: 'carry', mood: 'smile', shop: true },
  { floor: 'baja', x: 1.2, z: -3.4, heading: 0.4, pose: 'stand', mood: 'smile', shop: true },
  // First floor.
  { floor: 'primera', x: -16, z: -4, heading: 0, pose: 'carry', mood: 'smile', shop: true },
  { floor: 'primera', x: -10, z: -8, heading: Math.PI, pose: 'phone', mood: 'neutral', shop: true },
  { floor: 'primera', x: -14.4, z: 8, heading: 1.6, pose: 'arms', mood: 'worried', shop: true },
  { floor: 'primera', x: -3, z: -11.2, heading: Math.PI, pose: 'stand', mood: 'sleepy', shop: true },
  { floor: 'primera', x: 13.4, z: 3.6, heading: Math.PI, pose: 'carry', mood: 'angry', shop: true },
  { floor: 'primera', x: 13.4, z: 4.7, heading: Math.PI, pose: 'phone', mood: 'worried', shop: true },
  { floor: 'primera', x: 13.4, z: 6.4, heading: Math.PI, pose: 'arms', mood: 'furious', shop: true },
  { floor: 'primera', x: 14.8, z: 3.6, heading: Math.PI, pose: 'carry', mood: 'neutral', shop: true },
  { floor: 'primera', x: 16, z: -8, heading: 0, pose: 'stand', mood: 'neutral', shop: true },
  // Second floor.
  { floor: 'segunda', x: -16, z: -6.1, heading: 0, pose: 'sit', seat: true, mood: 'smile', shop: true },
  { floor: 'segunda', x: -15, z: -10.8, heading: Math.PI, pose: 'arms', mood: 'neutral', shop: true },
  { floor: 'segunda', x: 12.6, z: 7.4, heading: Math.PI, pose: 'phone', mood: 'neutral', shop: true },
  { floor: 'segunda', x: 17.6, z: -3, heading: Math.PI / 2, pose: 'arms', mood: 'surprised', shop: true },
  { floor: 'segunda', x: 17.6, z: 4.6, heading: Math.PI / 2, pose: 'stand', mood: 'smile', shop: true },
  // Third floor.
  { floor: 'tercera', x: -11.4, z: 4.2, heading: Math.PI, pose: 'arms', mood: 'laugh', shop: true },
  { floor: 'tercera', x: -14, z: -7.6, heading: Math.PI, pose: 'point', mood: 'smile', shop: true },
  { floor: 'tercera', x: -15, z: 11.8, heading: Math.PI, pose: 'stand', mood: 'smile', shop: true },
  { floor: 'tercera', x: -3, z: -13.4, heading: 0, pose: 'sit', seat: true, mood: 'laugh' },
  { floor: 'tercera', x: 16.4, z: -9.8, heading: -1.2, pose: 'carry', mood: 'neutral' },
  // The roof.
  { floor: 'azotea', x: -7, z: 13.0, heading: 0, pose: 'sit', seat: true, mood: 'smile', shop: true },
  { floor: 'azotea', x: -7, z: 9.2, heading: 0, pose: 'sit', seat: true, mood: 'neutral', shop: true },
  { floor: 'azotea', x: 4, z: 13.8, heading: 0, pose: 'stand', mood: 'surprised', shop: true },
];

// People who move: a passer-by on the street, a shopper on the ground floor,
// a shop assistant on the first floor, a customer on the second.
const P = (skin, age, body, hair, hairColor, top, topColor, bottom, bottomColor, extras = [], seed = 0) => L(skin, age, body, hair, hairColor, top, topColor, bottom, bottomColor, extras, { seed });
export const WALKERS = [
  { floor: 'baja', look: P('#c99468', 'adult', 'm', 'short', '#1a1210', 'coat', '#3a3a3a', 'pants', '#1a1a22', ['scarf'], 911), path: [[-18, 27.6], [18, 27.6]], speed: 1.2, pause: 2 },
  { floor: 'baja', look: P('#e8c0a0', 'adult', 'f', 'long', '#6a3a1a', 'coat', '#8a2a2a', 'jeans', '#24304a', ['handbag'], 912), path: [[7.4, 12], [7.4, -6]], speed: 0.9, pause: 3, delay: 4 },
  { floor: 'primera', look: P('#8d5a3c', 'young', 'f', 'bun', '#120d0b', 'uniform', '#1a1a22', 'skirt', '#1a1a22', [], 913), path: [[-8, -10], [-8, 10]], speed: 1.0, pause: 3 },
  { floor: 'segunda', look: P('#e2b896', 'old', 'm', 'bald', '#d8d8d8', 'coat', '#5a4a3a', 'pants', '#2a2a30', [], 914), path: [[8, -12], [8, 12]], speed: 0.7, pause: 4 },
];

// Short lines people say as you walk past (shown as bubbles near them).
export const CHATTER = [
  '¿Lo tienen en otra talla?', '¡Esto estaba más barato ayer!', '¿Dónde están los probadores?', 'Solo vengo a mirar.', '¿Me lo guarda un momento?',
  'Mira qué abrigo tan bonito.', '¿Aceptan devoluciones sin ticket?', 'No necesito nada, pero…', '¿A qué planta va la escalera?', '¡Qué cola en la caja!',
  'Me lo llevo en azul.', '¿Esto entra en la rebaja?', 'Huele a churros desde la azotea.', 'Mi madre compraba aquí.', 'Hoy no compro nada, de verdad.',
];

// Begoña on the store's speakers.
export const ANNOUNCEMENTS = [
  'Megafonía, Begoña: buenos días y bienvenidos a Almacenes Ferrer. Hoy empiezan las rebajas. Les recordamos que las puertas abren a las diez.',
  'Megafonía, Begoña: el cartel del escaparate tiene un pequeño error. Las rebajas son de hasta un cincuenta por ciento, no de un cinco.',
  'Megafonía, Begoña: los probadores están en la primera planta, junto a moda mujer. Máximo seis prendas por persona.',
  'Megafonía, Begoña: el ascensor panorámico sube directamente a la azotea y al Café Mirador.',
  'Megafonía, Begoña: con ticket regalo pueden cambiar el producto o recibir un vale en atención al cliente, en la planta baja.',
  'Megafonía, Begoña: por favor, no se sienten en las camas de la segunda planta. Bueno, un momento sí.',
  'Megafonía, Begoña: a las dos, bajo la cúpula, despedimos a nuestra compañera Pilar. Están todos invitados.',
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

const NOT_SOLID = new Set(['rug']);
const TALL = new Set(['liftshaft', 'column', 'escalator', 'window', 'shoewall', 'bagwall', 'cabin', 'cabinpart', 'tvwall', 'toyshelf', 'cage', 'dome', 'rack']);
// How high you stand after jumping onto something (Space).
const TOPS = { shoebench: 0.45, shoetable: 0.75, display: 1.0, counter: 1.05, wrapdesk: 0.9, piano: 1.0, pianobench: 0.5, saletable: 0.8, perfume: 1.0,
  shirttable: 0.9, selfcheckout: 1.1, sofa: 0.5, armchair: 0.5, bed: 0.6, techtable: 0.95, trainlayout: 0.9, toycounter: 1.0, toytable: 0.8,
  returns: 1.0, pallet: 1.2, canteentable: 0.75, chair: 0.46, canteencounter: 1.0, barcounter: 1.1, cafetable: 0.75, cafechair: 0.46,
  planter: 0.6, bench: 0.45, mirror: 1.9, mannequin: 1.8, lamp: 3.6, floorlamp: 1.6, stanchion: 1.0, tripod: 1.4, telescope: 1.3, plant: 1.2, void: null };
export function topOf(item) { return TOPS[item.type] ?? null; }

export function cameraBlockers(floor = 'baja') {
  return [...WALLS.filter((w) => w[5] === floor).map(wallBox), ...FURNITURE.filter((f) => f.floor === floor && TALL.has(f.type)).map(footprint)];
}

export function scenePeople(floor = 'baja') {
  return SCENES.filter((s) => s.floor === floor).flatMap((s) => [s.npc, ...(s.extras ?? [])]);
}
export function solidsFor(floor = 'baja') {
  const walls = WALLS.filter((w) => w[5] === floor).map((w) => ({ ...wallBox(w), prop: 'wall' }));
  const things = FURNITURE.filter((f) => f.floor === floor && f.solid !== false && !NOT_SOLID.has(f.type)).map((f) => ({ ...footprint(f), ...(topOf(f) != null ? { top: topOf(f) } : {}), prop: f.type }));
  const people = scenePeople(floor).map((p) => ({ ...box(p.x - 0.3, p.z - 0.3, p.x + 0.3, p.z + 0.3), person: true }));
  return [...walls, ...things, ...people];
}

// The white circle under the player, if any (on this floor).
export function spotAt(x, z, floor = 'baja', radius = SPOT_RADIUS) {
  let best = null, distance = radius;
  for (const scene of SCENES) {
    if (scene.floor !== floor) continue;
    const d = Math.hypot(scene.spot.x - x, scene.spot.z - z);
    if (d < distance) { distance = d; best = scene.id; }
  }
  return best;
}

// The closest circle not played yet, on this floor.
export function nextSpot(x, z, done = [], floor = 'baja') {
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
  { floor: 'baja', id: 'cupula', x: 0.4, z: -3.2, r: 1.2, title: 'La cúpula de colores', intro: 'Dos mil vidrios de 1924 sobre el atrio. Con sol, el suelo se llena de manchas azules y doradas.', themes: ['historia', 'arte'] },
  { floor: 'baja', id: 'rotulo', x: -1.6, z: 22.4, r: 1.2, title: 'El rótulo de las rebajas', intro: '«HASTA -5 %», dice el escaparate. Al cero le dio por irse esta madrugada.', themes: ['dinero', 'calle'] },
  { floor: 'primera', id: 'balcon', x: 0, z: 6.6, r: 1.1, title: 'El balcón de hierro', intro: 'Desde aquí se ve el piano, la cola de las cajas y la escalera de latón.', themes: ['historia', 'persona'] },
  { floor: 'segunda', id: 'cama', x: -15, z: -10.2, r: 1.1, title: 'La cama de exposición', intro: 'Un cartel dice «No sentarse». Nadie lo ha leído en toda la mañana.', themes: ['casa', 'humor'] },
  { floor: 'azotea', id: 'catedral', x: 6.2, z: 14.0, r: 1.2, title: 'La vista de la catedral', intro: 'Valdeluz entera, el río Albar y las torres de la catedral. Abajo, la cola parece una serpiente.', themes: ['ciudad', 'viaje'] },
];
