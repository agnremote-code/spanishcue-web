// La Noche de los Museos · the Museo de Valdelira in three.js: the square
// with the queue behind a red rope, the kiosk, the plane trees and the taxi
// rank; the stone façade of the Palacio de Montalbo (1752) with its banner
// and the bronze door wide open; inside, the entrance hall with the
// turnstiles and the grand staircase, the shop, the cloakroom, the café, the
// restoration workshop, the painting gallery with its framed canvases, the
// sculpture courtyard open to the sky with «El abrazo» in bronze, the
// antiquities room with the Roman bird mosaic and the glass cases, the
// tapestry room with its stopped clock, the dinosaur hall with the
// tyrannosaurus and the diplodocus, the storage in the basement and the roof
// terrace over the lights of Valdelira and its cathedral. Everything solid is
// drawn from layout.mjs, so what you see is what you bump into. In realistic
// mode marble, plaster, wood and cobbles are photographic surfaces
// (app/mundo-real) and the people get real bodies (enableRealPeople, called
// by World3D before this runs).
import * as THREE from 'three';
import { batchStatic, canvas, random } from '../noche-abierta/build3d';
import { addBlobShadow, animatePerson, createPerson, setMood, setPose, type Look, type Person } from '../noche-abierta/people3d';
import { fitSurfaces, surface } from '../mundo-real/real3d';
import {
  ALMACEN, ANTIGUEDADES, AZOTEA, CAFETERIA, CHATTER, CROWD, DINOSAURIOS, DOORS, FILLERS, FURNITURE, GALERIA, GUARDARROPA, PALACIO, PATIO, SCENES,
  TALLER, TAPICES, TIENDA, VESTIBULO, WALKERS, WALLS, footprint, walkerAt, type Walker,
} from './layout.mjs';

export type Npc = { person: Person; scene?: string; main?: boolean; x: number; z: number; y: number; heading: number; baseMood: string; seated?: boolean; talk?: string; key?: string; body?: string; seed: number; angryUntil?: number; kids?: number; queue?: boolean; hidden?: boolean };
export type Mover = { walker: Walker; person: Person; offset: number; x: number; z: number; moving?: boolean; body?: string; seed: number; key: string; angryUntil?: number; heading?: number };
export type Spot = { id: string; group: THREE.Group; ring: THREE.Mesh; gem: THREE.Mesh; material: THREE.MeshBasicMaterial };
export type Body = { x: number; z: number; radius?: number; who: Npc | Mover };
export type Museo = {
  npcs: Npc[];
  movers: Mover[];
  spots: Spot[];
  animate: (t: number, dt: number, px: number, pz: number, camera: THREE.Camera) => void;
  setSceneMood: (id: string | null, mood: string | null) => void;
  /** The night: 0 the doors open at eight, 1 the small hours, 2 the bronze door closes at three. */
  setSky: (phase: number) => void;
  /** How full the museum is, 1 at midnight, lower towards three: the queue and the rooms empty. */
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
function dotTexture() {
  const t = canvas(64, 64, ctx => {
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.4, 'rgba(255,255,255,0.7)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  });
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---------------------------------------------------------------- the canvases
// Every painting of the gallery is painted here, in a few strokes, so nothing
// is downloaded: a portrait, Remedios with her apron, the still life with
// pomegranates (and the little fly), a grey river, a married couple, a
// seascape, «Azul número 4» (upside down) and a man in a black hat.
function artTexture(kind: string, w = 384, h = 480) {
  const t = canvas(w, h, ctx => {
    const r = random(kind.length * 97 + w);
    const bg = (c: string) => { ctx.fillStyle = c; ctx.fillRect(0, 0, w, h); };
    const blob = (x: number, y: number, rx: number, ry: number, c: string) => { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); };
    const figure = (dress: string, skin: string, hair: string, extra?: () => void) => {
      const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#3a2a1c'); g.addColorStop(1, '#14100c'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      blob(w / 2, h * 0.92, w * 0.42, h * 0.38, dress);
      blob(w / 2, h * 0.36, w * 0.15, h * 0.13, skin);
      blob(w / 2, h * 0.28, w * 0.17, h * 0.09, hair);
      blob(w / 2 - w * 0.05, h * 0.36, 4, 3, '#1a1010'); blob(w / 2 + w * 0.05, h * 0.36, 4, 3, '#1a1010');
      extra?.();
    };
    switch (kind) {
      case 'remedios': figure('#3a2a3a', '#d8a882', '#2a1810', () => {
        ctx.fillStyle = '#e8d8b0'; ctx.fillRect(w * 0.36, h * 0.62, w * 0.28, h * 0.36); // the apron
        ctx.fillStyle = '#b8a070'; ctx.beginPath(); ctx.moveTo(w * 0.34, h * 0.5); ctx.lineTo(w * 0.66, h * 0.5); ctx.lineTo(w / 2, h * 0.6); ctx.fill(); // the silk scarf
      }); break;
      case 'retrato': figure('#5a1c22', '#e8c0a0', '#6a4a2a', () => { ctx.fillStyle = '#e8e0c8'; ctx.fillRect(w * 0.4, h * 0.5, w * 0.2, h * 0.05); }); break;
      case 'retrato2': figure('#141414', '#c99468', '#141414', () => { ctx.fillStyle = '#0c0c0c'; ctx.fillRect(w * 0.28, h * 0.16, w * 0.44, h * 0.05); ctx.fillRect(w * 0.36, h * 0.06, w * 0.28, h * 0.12); }); break;
      case 'esposos': {
        bg('#2a2418');
        for (const [x, c] of [[0.32, '#1e2a3a'], [0.68, '#5a2a3a']] as [number, string][]) { blob(w * x, h * 0.92, w * 0.22, h * 0.36, c); blob(w * x, h * 0.4, w * 0.09, h * 0.08, '#e2b896'); blob(w * x, h * 0.34, w * 0.1, h * 0.05, '#3a2416'); }
        break;
      }
      case 'bodegon': {
        bg('#120e0a');
        ctx.fillStyle = '#4a3a2a'; ctx.fillRect(0, h * 0.66, w, h * 0.34);
        for (let i = 0; i < 5; i++) blob(w * (0.25 + i * 0.12), h * (0.6 - (i % 2) * 0.05), w * 0.08, w * 0.08, i % 2 ? '#a8222a' : '#c8402a');
        blob(w * 0.55, h * 0.5, w * 0.05, w * 0.05, '#e8c0a0');
        blob(w * 0.48, h * 0.55, 5, 3, '#0a0a0a'); // the fly, painted back on
        break;
      }
      case 'paisaje': {
        const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#8a9aa8'); g.addColorStop(0.5, '#a8a89a'); g.addColorStop(1, '#4a5a3a'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#6a7a88'; ctx.beginPath(); ctx.moveTo(0, h * 0.7); ctx.quadraticCurveTo(w * 0.5, h * 0.55, w, h * 0.68); ctx.lineTo(w, h * 0.8); ctx.quadraticCurveTo(w * 0.5, h * 0.66, 0, h * 0.82); ctx.fill();
        for (let i = 0; i < 6; i++) blob(w * r(), h * (0.45 + r() * 0.1), w * 0.06, h * 0.08, '#3a4a2a');
        break;
      }
      case 'marina': {
        const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#c8b890'); g.addColorStop(0.45, '#e8d8b0'); g.addColorStop(0.46, '#2a4a6a'); g.addColorStop(1, '#1a2a3a'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#f2ece0'; ctx.beginPath(); ctx.moveTo(w * 0.5, h * 0.2); ctx.lineTo(w * 0.62, h * 0.44); ctx.lineTo(w * 0.5, h * 0.44); ctx.fill();
        ctx.fillStyle = '#3a2a1a'; ctx.fillRect(w * 0.42, h * 0.44, w * 0.24, h * 0.03);
        break;
      }
      case 'azul': {
        // «Azul número 4»: big blue fields and one orange stripe, hung upside down since 1990.
        bg('#1a3a8a');
        ctx.fillStyle = '#2a5ac8'; ctx.fillRect(w * 0.08, h * 0.08, w * 0.84, h * 0.5);
        ctx.fillStyle = '#0e1e4a'; ctx.fillRect(w * 0.08, h * 0.64, w * 0.84, h * 0.28);
        ctx.fillStyle = '#e8762a'; ctx.fillRect(w * 0.08, h * 0.59, w * 0.84, h * 0.03);
        ctx.fillStyle = '#f2f2f2'; ctx.save(); ctx.translate(w * 0.86, h * 0.95); ctx.rotate(Math.PI); ctx.font = '700 20px Georgia'; ctx.fillText('E. L.', 0, 0); ctx.restore();
        break;
      }
      default: bg('#5a4a3a');
    }
  });
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function mosaicTexture() {
  const t = canvas(512, 512, ctx => {
    const r = random(31);
    for (let y = 0; y < 512; y += 8) for (let x = 0; x < 512; x += 8) {
      const cx = x - 256, cy = y - 256, d = Math.hypot(cx, cy);
      const border = x < 40 || y < 40 || x > 472 || y > 472;
      const bird = Math.hypot(cx + 70, cy + 40) < 60 || Math.hypot(cx - 90, cy - 70) < 46 || Math.hypot(cx - 20, cy + 110) < 38;
      ctx.fillStyle = border ? ((x + y) % 32 ? '#7a2a1a' : '#e8d8b8') : bird ? (r() < 0.5 ? '#2a5a8a' : '#c8a050') : d < 220 ? (r() < 0.5 ? '#e8dcc0' : '#d8cca8') : '#b89a70';
      ctx.fillRect(x + 0.5, y + 0.5, 7, 7);
    }
    ctx.fillStyle = '#c8b898'; ctx.fillRect(250, 300, 8, 8); // the hole of the blue tile, until Fermín brings it back
  });
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function tapestryTexture(seed: number) {
  const t = canvas(512, 256, ctx => {
    const r = random(seed);
    ctx.fillStyle = '#5a3a2a'; ctx.fillRect(0, 0, 512, 256);
    ctx.fillStyle = '#3a4a2a'; ctx.fillRect(16, 16, 480, 224);
    for (let i = 0; i < 18; i++) { ctx.fillStyle = r() < 0.5 ? '#2a3a1a' : '#5a6a3a'; ctx.beginPath(); ctx.ellipse(30 + r() * 450, 60 + r() * 140, 20 + r() * 30, 30 + r() * 40, 0, 0, Math.PI * 2); ctx.fill(); }
    for (let i = 0; i < 4; i++) { ctx.fillStyle = '#a8603a'; ctx.beginPath(); ctx.ellipse(80 + i * 110, 170, 26, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#8a2a22'; ctx.fillRect(70 + i * 110, 120, 10, 40); }
    ctx.strokeStyle = '#c8a050'; ctx.lineWidth = 6; ctx.strokeRect(10, 10, 492, 236);
  });
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function windowsTexture(seed: number) {
  const t = canvas(128, 256, ctx => {
    const r = random(seed);
    ctx.fillStyle = '#1a1820'; ctx.fillRect(0, 0, 128, 256);
    for (let y = 8; y < 248; y += 24) for (let x = 8; x < 120; x += 20) { ctx.fillStyle = r() < 0.45 ? (r() < 0.5 ? '#ffd890' : '#f2c070') : '#2a2630'; ctx.fillRect(x, y, 10, 14); }
  }, true);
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
// for a cold November night out at the museum.
const CROWD_LOOKS: Look[] = [
  Lk('#e2b896', 'old', 'f', 'bob', '#d8d8d8', 'coat', '#4a2a3a', 'skirt', '#2a2a2a', ['scarf', 'glasses'], 401), // Gregoria
  Lk('#a8724e', 'adult', 'm', 'short', '#120d0b', 'jacket', '#3a4a5a', 'jeans', '#24304a', [], 402), // Damián
  Lk('#f0d6c0', 'young', 'f', 'ponytail', '#c89050', 'coat', '#c84a3a', 'jeans', '#24304a', ['earrings'], 403), // Celia
  Lk('#c99468', 'elderly', 'm', 'bald', '#c8c8c8', 'sweater', '#6a4a2a', 'pants', '#2a2a2a', ['glasses'], 404), // Octavio
  Lk('#dcae88', 'adult', 'f', 'curly', '#3a2416', 'jacket', '#2a5a4a', 'pants', '#1e1e24', ['earrings'], 405), // Consuelo
  Lk('#e8c0a0', 'adult', 'm', 'short', '#6a3a1a', 'coat', '#2a2a30', 'pants', '#2a2a30', ['glasses', 'beard'], 406), // Saúl
  Lk('#b9825c', 'old', 'f', 'bun', '#e8e8e8', 'coat', '#5a3a5a', 'skirt', '#2a2a2a', ['glasses'], 407), // Begoña
  Lk('#5a3a28', 'young', 'm', 'buzz', '#120d0b', 'hoodie', '#4a4a5a', 'jeans', '#24304a', [], 408), // Fabián
  Lk('#e2b896', 'adult', 'f', 'long', '#2a1a12', 'coat', '#e8e0d0', 'pants', '#1e1e24', [], 409), // Inmaculada
  Lk('#c48f69', 'young', 'm', 'curly', '#2a1a12', 'jacket', '#8a6a2a', 'jeans', '#24304a', ['glasses'], 410), // Tobías
  Lk('#8d5a3c', 'adult', 'f', 'braids', '#120d0b', 'coat', '#2a3a6a', 'pants', '#2a2a30', ['earrings'], 411), // Rocío
  Lk('#d8a882', 'elderly', 'm', 'short', '#9a9a9a', 'suit', '#3a3a3a', 'pants', '#2a2a2a', ['mustache'], 412), // Eusebio
  Lk('#f0d0b4', 'elderly', 'f', 'bun', '#a8a8a8', 'sweater', '#7a3a3a', 'skirt', '#3a3030', ['glasses'], 413), // Adela
  Lk('#a8724e', 'child', 'm', 'short', '#120d0b', 'hoodie', '#e0a030', 'jeans', '#24304a', [], 414), // Hugo
  Lk('#e8c0a0', 'young', 'f', 'long', '#6a2a18', 'sweater', '#3a6a8a', 'jeans', '#24304a', ['glasses'], 415), // Paloma
  Lk('#c99468', 'adult', 'm', 'short', '#2a1a12', 'coat', '#5a2a2a', 'pants', '#2a2a30', ['scarf'], 416), // Néstor
  Lk('#b9825c', 'old', 'm', 'cap', '#e8e8e8', 'coat', '#3a3a2a', 'pants', '#2a2a2a', ['beard'], 417), // Wenceslao
];
const VISITORS: Look[] = [
  Lk('#c99468', 'adult', 'f', 'long', '#120d0b', 'coat', '#d84a6a', 'jeans', '#24304a', ['scarf'], 601),
  Lk('#8d5a3c', 'adult', 'm', 'short', '#120d0b', 'jacket', '#3a5a8a', 'pants', '#2a2a30', [], 602),
  Lk('#e8c0a0', 'young', 'f', 'ponytail', '#6a2a18', 'hoodie', '#e0c040', 'jeans', '#24304a', [], 603),
  Lk('#a8724e', 'old', 'm', 'short', '#9a9a9a', 'coat', '#4a4a3a', 'pants', '#3a3028', ['hat', 'mustache'], 604),
  Lk('#5a3a28', 'young', 'm', 'buzz', '#120d0b', 'jacket', '#2a2a2a', 'pants', '#2a2a2a', [], 605),
  Lk('#dcae88', 'adult', 'f', 'bun', '#3a2416', 'coat', '#5a8a6a', 'pants', '#2a2a30', ['scarf'], 606),
  Lk('#c48f69', 'adult', 'm', 'curly', '#2a1a12', 'sweater', '#f4f0ea', 'jeans', '#24304a', [], 607),
  Lk('#f0d6c0', 'old', 'f', 'bob', '#c8c8c8', 'coat', '#8a3a3a', 'skirt', '#2a2a2a', ['glasses'], 608),
  Lk('#b9825c', 'child', 'f', 'ponytail', '#120d0b', 'coat', '#e04080', 'pants', '#2a2a30', [], 609),
  Lk('#e2b896', 'elderly', 'm', 'short', '#e8e8e8', 'suit', '#2a3a4a', 'pants', '#2a2a2a', ['glasses'], 610),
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
// A November night over the city: the last deep blue at eight, then the
// navy black of the small hours, with the orange glow of the streets low
// on the horizon.
function skyDome() {
  const geo = new THREE.SphereGeometry(SKY_R * 1.02, 48, 24);
  const material = new THREE.ShaderMaterial({
    uniforms: { uPhase: { value: 0 } },
    vertexShader: 'varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      varying vec3 vDir; uniform float uPhase;
      void main() {
        float h = clamp(vDir.y, -0.1, 1.0);
        float early = clamp(1.0 - uPhase, 0.0, 1.0);
        vec3 zenith = mix(vec3(0.01, 0.014, 0.04), vec3(0.03, 0.05, 0.16), early);
        vec3 horizon = mix(vec3(0.10, 0.07, 0.10), vec3(0.20, 0.16, 0.26), early);
        vec3 col = mix(horizon, zenith, pow(max(h, 0.0), 0.45));
        col += vec3(0.22, 0.10, 0.03) * exp(-max(h, 0.0) * 9.0) * 0.6;
        if (vDir.y < 0.0) col = horizon * 0.6;
        gl_FragColor = vec4(col, 1.0);
      }`,
    side: THREE.BackSide, depthWrite: false, fog: false,
  });
  const dome = new THREE.Mesh(geo, material);
  dome.renderOrder = -4;
  dome.frustumCulled = false;
  return { dome, material };
}
// Valdelira all round: blocks of flats and old houses with lit windows, and
// the cathedral with its bell tower to the south, beyond the roof terrace.
function city(low: boolean) {
  const group = new THREE.Group();
  const rnd = random(1889);
  const n = low ? 30 : 60;
  const mats = [0, 1, 2, 3].map(i => new THREE.MeshBasicMaterial({ map: windowsTexture(40 + i), fog: true }));
  for (const m of mats) { m.map!.wrapS = m.map!.wrapT = THREE.RepeatWrapping; }
  const roofMat = new THREE.MeshBasicMaterial({ color: '#141218' });
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rnd() * 0.05;
    const r = 85 + rnd() * 60;
    const h = 10 + rnd() * 22, w = 12 + rnd() * 14;
    const x = Math.sin(a) * r, z = Math.cos(a) * r;
    if (z < -60 && Math.abs(x) < 40) continue; // the cathedral square
    const m = mats[i % mats.length].clone(); m.map = mats[i % mats.length].map!.clone(); m.map.needsUpdate = true; m.map.repeat.set(w / 10, h / 14);
    const b = new THREE.Mesh(B(w, h, w * 0.8), m);
    b.position.set(x, h / 2 - 0.2, z); b.lookAt(0, h / 2, 0);
    group.add(b);
    const roof = new THREE.Mesh(B(w + 0.6, 0.6, w * 0.8 + 0.6), roofMat); roof.position.set(x, h + 0.1, z); roof.rotation.copy(b.rotation); group.add(roof);
  }
  // The cathedral: a long nave, a bell tower with lit arches and a spire.
  const stoneMat = new THREE.MeshBasicMaterial({ color: '#4a4040' }), glow = new THREE.MeshBasicMaterial({ color: '#ffcf80' });
  const nave = new THREE.Mesh(B(26, 20, 60), stoneMat); nave.position.set(10, 10, -110); group.add(nave);
  const tower = new THREE.Mesh(B(10, 46, 10), stoneMat); tower.position.set(-8, 23, -84); group.add(tower);
  for (const s of [-1, 1]) { const arch = new THREE.Mesh(B(3, 6, 0.4), glow); arch.position.set(-8 + s * 2.2, 40, -78.9); group.add(arch); }
  const spire = new THREE.Mesh(new THREE.ConeGeometry(6.5, 18, 4), stoneMat); spire.position.set(-8, 55, -84); spire.rotation.y = Math.PI / 4; group.add(spire);
  for (let k = 0; k < 6; k++) { const win = new THREE.Mesh(B(0.4, 7, 3), glow); win.position.set(-3.2, 10, -95 - k * 8); group.add(win); }
  return group;
}

// ---------------------------------------------------------------- the museum
export function buildMuseo(scene: THREE.Scene, opts: { low: boolean; shadows: boolean; real: boolean }): Museo {
  const real = opts.real;
  const world = new THREE.Group();
  world.name = 'museo-de-valdelira';
  scene.add(world);
  const statics = new THREE.Group();
  world.add(statics);
  const keep: THREE.Object3D[] = [];

  // Materials: photographic in realistic mode, plain colours on phones.
  const cobbles = real ? surface('cobblestone_floor_04', '#9a948c') : std('#6a6660', 0.95);
  const asphalt = real ? surface('asphalt_02', '#4a4846') : std('#36363a', 0.95);
  const marble = real ? surface('marble_01', '#e8e2d6') : std('#ddd6c8', 0.35);
  const parquet = real ? surface('laminate_floor_02', '#9a6a40') : std('#8a5a34', 0.6);
  const tiles = real ? surface('floor_tiles_06', '#b86a4a') : std('#a8603e', 0.8);
  const concrete = real ? surface('concrete_floor_02', '#8a8884') : std('#7a7874', 0.9);
  const plaster = real ? surface('plastered_wall_04', '#e8dcc4') : std('#e2d6bc', 0.9);
  const greenWall = real ? surface('plastered_wall_04', '#3a5a48') : std('#365646', 0.9);
  const redWall = real ? surface('plastered_wall_04', '#7a2a2e') : std('#6e2629', 0.9);
  const stone = real ? surface('concrete_wall_008', '#c8b89a') : std('#bcac8c', 0.9);
  const ceilingMat = real ? surface('ceiling_interior', '#f2ece0') : std('#ece4d4', 0.95);
  const wood = real ? surface('wood_table_001', '#6a4228') : std('#5e3a22', 0.6);
  const lightWood = real ? surface('wood_planks', '#b08a5a') : std('#a8824e', 0.75);
  const metal = std('#8a9098', 0.35, 0.75), iron = std('#24262a', 0.6, 0.6), dark = std('#1e2024', 0.7), white = std('#f0ede6', 0.5);
  const brass = std('#c8a050', 0.3, 0.85), bronze = std('#6a4a2a', 0.35, 0.8), whiteMarble = std('#f2eee6', 0.25);
  const velvet = std('#7a1a24', 0.9), terracotta = std('#b05a34', 0.8), leaf = std('#2e5a2a', 0.9), bone = std('#e2d6b8', 0.7);
  const glassMat = std('#cfe2ea', 0.05, 0, { transparent: true, opacity: 0.22, depthWrite: false });
  const lampMat = new THREE.MeshStandardMaterial({ color: '#fff4d8', emissive: '#ffd890', emissiveIntensity: 1.6, roughness: 0.4 });
  const windowMat = new THREE.MeshStandardMaterial({ color: '#ffd8a0', emissive: '#ffb860', emissiveIntensity: 1.0, roughness: 0.3 });

  // ------------------------------------------------------------ floors
  const ground = add(statics, B(820, 0.2, 820), asphalt, 0, -0.1, 0); ground.castShadow = false;
  const patch = (r: { x0: number; x1: number; z0: number; z1: number }, mat: THREE.Material, y = 0.01) => { const m = add(statics, B(r.x1 - r.x0, 0.02, r.z1 - r.z0), mat, (r.x0 + r.x1) / 2, y, (r.z0 + r.z1) / 2); m.castShadow = false; return m; };
  patch({ x0: -46, x1: 46, z0: 14, z1: 40 }, cobbles, 0.006); // the square
  patch({ x0: -40, x1: 40, z0: PALACIO.z0 - 2, z1: 14 }, stone, 0.004); // the pavement round the palace
  for (const r of [VESTIBULO, GALERIA, ANTIGUEDADES]) patch(r, marble, 0.012);
  for (const r of [CAFETERIA, TIENDA, GUARDARROPA, TAPICES]) patch(r, parquet, 0.012);
  for (const r of [TALLER, ALMACEN]) patch(r, concrete, 0.012);
  patch(DINOSAURIOS, marble, 0.012);
  patch(PATIO, stone, 0.013);
  patch(AZOTEA, tiles, 0.013);
  // A red carpet from the bronze door to the turnstiles.
  add(statics, B(2.4, 0.02, 11), velvet, 0, 0.02, 9.0).castShadow = false;

  // ------------------------------------------------------------ walls
  const inRect = (r: { x0: number; x1: number; z0: number; z1: number }, x: number, z: number, m = 0.3) => x >= r.x0 - m && x <= r.x1 + m && z >= r.z0 - m && z <= r.z1 + m;
  const OUTER_H = 9, INNER_H = 4.4;
  const tallBeside = (x: number, z: number) => inRect(PATIO, x, z, 0.05) || inRect(AZOTEA, x, z, 0.05);
  // The colour of the room each inner wall faces: green in the gallery, red in the tapestry room, plaster elsewhere.
  const wallMat = (x: number, z: number) => inRect(GALERIA, x, z, -0.2) ? greenWall : inRect(TAPICES, x, z, -0.2) ? redWall : plaster;
  for (const seg of WALLS as [number, number, number, number, string][]) {
    const [x0, z0, x1, z1, kind] = seg;
    const len = Math.hypot(x1 - x0, z1 - z0), mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
    const ang = x0 === x1 ? 0 : Math.PI / 2;
    if (kind === 'rail') {
      // Brass bollards with a red velvet rope between them.
      const n = Math.max(1, Math.round(len / 2));
      for (let k = 0; k <= n; k++) { const px = x0 + (x1 - x0) * k / n, pz = z0 + (z1 - z0) * k / n; add(statics, C(0.05, 0.08, 0.95, 10), brass, px, 0.475, pz); add(statics, S(0.07, 10, 8), brass, px, 0.98, pz).castShadow = false; }
      add(statics, B(0.05, 0.05, len), velvet, mx, 0.86, mz, ang).castShadow = false;
      continue;
    }
    if (kind === 'parapet') {
      // The stone balustrade of the roof terrace: plinth, balusters and handrail.
      add(statics, B(0.5, 0.25, len), stone, mx, 0.125, mz, ang);
      add(statics, B(0.5, 0.12, len), stone, mx, 1.04, mz, ang);
      const n = Math.floor(len / 0.4);
      for (let k = 0; k < n; k++) { const t = (k + 0.5) / n; add(statics, C(0.07, 0.09, 0.74, 8), stone, x0 + (x1 - x0) * t, 0.62, z0 + (z1 - z0) * t).castShadow = false; }
      continue;
    }
    if (kind === 'arcade') {
      // The courtyard arcade: stone piers between the arches, wall above.
      add(statics, B(0.5, 3.0, len), stone, mx, 1.5, mz, ang);
      add(statics, B(0.5, OUTER_H - 3.0, len), stone, mx, 3.0 + (OUTER_H - 3.0) / 2, mz, ang);
      continue;
    }
    if (kind === 'inner') {
      const h = tallBeside(mx, mz) ? OUTER_H : INNER_H;
      add(statics, B(0.2, h, len), wallMat(mx + (ang ? 0 : 0.3), mz + (ang ? 0.3 : 0)), mx, h / 2, mz, ang);
      continue;
    }
    add(statics, B(0.4, OUTER_H, len), stone, mx, OUTER_H / 2, mz, ang);
    // A cornice along the top of the façade walls.
    add(statics, B(0.7, 0.35, len + 0.3), stone, mx, OUTER_H + 0.1, mz, ang).castShadow = false;
  }
  // Lintels over the doors (walls go on above them), arches round the courtyard, and the sign over each door.
  for (const d of DOORS as { x: number; z: number; w: number; label: string; face: string }[]) {
    const outer = d.z === PALACIO.z1;
    const arcade = !outer && (inRect(PATIO, d.x, d.z, 0.4));
    const from = outer ? 3.6 : 2.7;
    const top = outer || arcade || tallBeside(d.x, d.z) ? OUTER_H : INNER_H;
    const alongX = d.face === 'south' || d.face === 'north';
    const thick = outer ? 0.4 : arcade ? 0.5 : 0.2;
    add(statics, alongX ? B(d.w, top - from, thick) : B(thick, top - from, d.w), outer || arcade ? stone : plaster, d.x, (top + from) / 2, d.z);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(outer ? 3.4 : 1.6, outer ? 0.5 : 0.26), new THREE.MeshBasicMaterial({ map: sign(d.label, outer ? '#1e1a14' : '#2b1f3a', '#f2e2c0', 1024, 160), toneMapped: false }));
    const off = thick / 2 + 0.02;
    const y = outer ? 4.1 : 2.95;
    if (d.face === 'south') { m.position.set(d.x, y, d.z + off); }
    else if (d.face === 'north') { m.position.set(d.x, y, d.z - off); m.rotation.y = Math.PI; }
    else if (d.face === 'east') { m.position.set(d.x + off, y, d.z); m.rotation.y = Math.PI / 2; }
    else { m.position.set(d.x - off, y, d.z); m.rotation.y = -Math.PI / 2; }
    world.add(m); keep.push(m);
  }
  // Arches over the openings of the courtyard arcade.
  {
    const arch = (x: number, z: number, w: number, ry: number) => { const a = add(statics, new THREE.TorusGeometry(w / 2, 0.16, 6, 14, Math.PI), stone, x, 3.0, z, ry); a.castShadow = false; };
    for (const x of [-4.5, 0, 4.5]) arch(x, 2, x === 0 ? 2.6 : 2.0, 0);
    arch(0, -12, 2.6, 0);
    for (const z of [-8.5, -5, -1.5]) { arch(-8, z, z === -5 ? 2.4 : 2.0, Math.PI / 2); arch(8, z, z === -5 ? 2.4 : 2.0, Math.PI / 2); }
  }
  // The bronze door, both leaves swung open against the inside of the façade.
  for (const s of [-1, 1]) add(statics, B(1.2, 3.5, 0.12), bronze, s * 1.95, 1.75, 13.55).castShadow = false;
  // Ceilings inside, the roof on top; the courtyard and the roof terrace stay open to the sky.
  {
    const rooms = [CAFETERIA, TIENDA, VESTIBULO, GUARDARROPA, TALLER, GALERIA, ANTIGUEDADES, TAPICES, DINOSAURIOS, ALMACEN];
    for (const r of rooms) {
      const c = add(statics, B(r.x1 - r.x0, 0.12, r.z1 - r.z0), ceilingMat, (r.x0 + r.x1) / 2, INNER_H + 0.06, (r.z0 + r.z1) / 2); c.castShadow = false;
      const roof = add(statics, B(r.x1 - r.x0 + 0.2, 0.3, r.z1 - r.z0 + 0.2), std('#5a4a44', 0.9), (r.x0 + r.x1) / 2, OUTER_H - 0.15, (r.z0 + r.z1) / 2); roof.castShadow = false;
    }
    // Glass skylight over the dinosaurs (1927).
    const sky = add(statics, B(16, 0.06, 10), std('#2a3a5a', 0.1, 0, { emissive: '#1a2440', emissiveIntensity: 0.6 }), -3, INNER_H + 0.0, -21); sky.castShadow = false;
    // Lit windows on the façade and the sides of the palace: two rows.
    for (const x of [-30, -24, -18, -12, -6, 6, 12, 18, 24, 30]) for (const y of [2.2, 6.2]) {
      if (Math.abs(x) < 4 && y < 3) continue;
      add(statics, B(1.3, 1.9, 0.06), windowMat, x, y, PALACIO.z1 + 0.22).castShadow = false;
    }
    for (const z of [-24, -16, -6, 6]) for (const y of [2.2, 6.2]) add(statics, B(0.06, 1.9, 1.3), windowMat, PALACIO.x0 - 0.22, y, z).castShadow = false;
    // The columns and the pediment over the bronze door.
    for (const x of [-3.6, -2.0, 2.0, 3.6]) { add(statics, C(0.32, 0.36, 6.4, 14), stone, x, 3.2, PALACIO.z1 + 0.5); add(statics, B(0.8, 0.3, 0.8), stone, x, 0.15, PALACIO.z1 + 0.5); }
    const ped = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-4.6, 0), new THREE.Vector2(4.6, 0), new THREE.Vector2(0, 1.8)])), stone);
    ped.position.set(0, 6.7, PALACIO.z1 + 0.86); world.add(ped); keep.push(ped);
    add(statics, B(9.6, 0.4, 1.1), stone, 0, 6.5, PALACIO.z1 + 0.5).castShadow = false;
    const plaque = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 0.6), new THREE.MeshBasicMaterial({ map: sign('MVSEO DE VALDELIRA · MDCCLII', '#c8b89a', '#3a2a1a', 1024, 120), toneMapped: false }));
    plaque.position.set(0, 7.4, PALACIO.z1 + 0.44); world.add(plaque); keep.push(plaque);
  }

  // ------------------------------------------------------------ furniture
  const anim = { pendulum: null as THREE.Object3D | null, lamps: [] as THREE.Mesh[] };
  const rnd = random(7);
  const lightsAt: [number, number, number, string, number, number][] = [];
  const hang = (parent: THREE.Object3D, mesh: THREE.Mesh) => { parent.add(mesh); keep.push(mesh); return mesh; };
  for (const item of FURNITURE as { type: string; x: number; z: number; w: number; d: number; rot?: number; color?: string; art?: string; taxi?: boolean }[]) {
    const f = footprint(item), w = f.x1 - f.x0, d = f.z1 - f.z0, x = item.x, z = item.z;
    const g = new THREE.Group(); g.position.set(x, 0, z);
    const textured = ['painting', 'tapestry', 'mosaic', 'banner', 'leaflets', 'kiosk', 'car', 'crate', 'clock'].includes(item.type);
    (textured ? world : statics).add(g);
    const face = ((item.rot ?? 0) * Math.PI) / 2;
    const turned = new THREE.Group(); turned.rotation.y = face; g.add(turned);
    switch (item.type) {
      case 'kiosk': {
        add(g, B(w - 0.2, 2.4, d - 0.2), std('#2a4a3a', 0.6), 0, 1.2);
        const roof = add(g, new THREE.ConeGeometry(w * 0.8, 0.8, 8), std('#1e3a2a', 0.6), 0, 2.8, 0); roof.castShadow = false;
        const poster = hang(g, new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.0), new THREE.MeshBasicMaterial({ map: sign('PRENSA\nREVISTAS', '#f2e8d0', '#2a1a1a', 512, 320) })));
        poster.position.set(0, 1.5, (d - 0.2) / 2 + 0.01);
        break;
      }
      case 'tree': add(g, C(0.18, 0.24, 3.2, 8), std('#5a4a3a', 0.95), 0, 1.6); { const c = add(g, S(2.0, 10, 8), leaf, 0, 4.4, 0); c.scale.set(1, 0.8, 1); c.castShadow = false; } break;
      case 'lamppost': {
        add(g, C(0.06, 0.1, 4.2, 8), iron, 0, 2.1); const l = add(g, B(0.35, 0.45, 0.35), lampMat, 0, 4.4, 0); l.castShadow = false;
        lightsAt.push([x, 4.2, z, '#ffd8a0', 6, 14]);
        break;
      }
      case 'car': {
        const paint = std(item.color ?? '#8a1e1e', 0.35, 0.5);
        add(g, B(w, 0.7, d), paint, 0, 0.6); add(g, B(w * 0.55, 0.5, d - 0.12), paint, -0.2, 1.2);
        add(g, B(w * 0.55 + 0.02, 0.36, d - 0.1), glassMat, -0.2, 1.2, 0).castShadow = false;
        for (const a of [-1, 1]) for (const s of [-1, 1]) { const wh = add(g, C(0.32, 0.32, 0.22, 14), dark, a * (w / 2 - 0.8), 0.32, s * (d / 2 - 0.08)); wh.rotation.x = Math.PI / 2; }
        if (item.taxi) {
          // Anselmo's taxi, left at the door with the TAXI light on.
          add(g, B(0.5, 0.18, 0.24), new THREE.MeshStandardMaterial({ color: '#ffe080', emissive: '#ffc040', emissiveIntensity: 1.2 }), -0.2, 1.55, 0).castShadow = false;
          add(g, B(w + 0.02, 0.1, d + 0.02), std('#1e1e1e', 0.6), 0, 0.75, 0).castShadow = false;
        }
        break;
      }
      case 'leaflets': {
        add(g, B(w, 0.05, d), lightWood, 0, 0.76); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, B(0.05, 0.74, 0.05), dark, a * (w / 2 - 0.06), 0.37, b * (d / 2 - 0.06));
        for (let k = 0; k < 4; k++) add(g, B(0.22, 0.04 + k * 0.02, 0.3), std(k % 2 ? '#f2e8d0' : '#8a2335', 0.9), -0.55 + k * 0.36, 0.8 + k * 0.01, 0).castShadow = false;
        break;
      }
      case 'banner': {
        const m = hang(g, new THREE.Mesh(new THREE.PlaneGeometry(w, 2.4), new THREE.MeshBasicMaterial({ map: sign('NOCHE DE LOS MUSEOS\n28.ª edición · entrada libre · 20:00–03:00', '#8a2335', '#f8ecd8', 1024, 420), side: THREE.DoubleSide, toneMapped: false })));
        m.position.set(0, 5.4, 0.22);
        break;
      }
      case 'turnstile': {
        for (const a of [-1, 1]) add(g, B(0.2, 1.0, d), metal, a * (w / 2 - 0.1), 0.5, 0);
        for (let k = 0; k < 3; k++) { const arm = add(g, C(0.025, 0.025, 0.5, 6), metal, 0, 0.85, 0); arm.rotation.set(Math.PI / 2, (k / 3) * Math.PI * 2, 0); arm.castShadow = false; }
        add(g, B(0.12, 0.06, 0.1), std('#0a1a10', 0.3, 0, { emissive: '#40e080', emissiveIntensity: 0.9 }), w / 2 - 0.1, 1.04, 0).castShadow = false;
        break;
      }
      case 'desk': add(g, B(w, 1.0, d), wood, 0, 0.5); add(g, B(w + 0.1, 0.05, d + 0.1), whiteMarble, 0, 1.02); add(g, B(0.5, 0.35, 0.04), dark, 0.5, 1.25, -0.1); break;
      case 'staircase': {
        // The grand staircase up to the first floor (drawn, not climbed): marble steps, brass rails.
        const n = 8;
        for (let k = 0; k < n; k++) add(g, B(w, 0.2 * (k + 1), d / n), whiteMarble, 0, 0.1 * (k + 1), d / 2 - (k + 0.5) * d / n);
        for (const s of [-1, 1]) { const rail = add(g, C(0.04, 0.04, Math.hypot(d, 1.6), 8), brass, s * (w / 2 - 0.05), 1.75, 0); rail.rotation.x = Math.atan2(d, 1.6) - Math.PI / 2 + Math.PI; rail.castShadow = false; for (let k = 0; k < 4; k++) add(g, C(0.03, 0.03, 0.9, 6), brass, s * (w / 2 - 0.05), 0.6 + k * 0.38, d / 2 - 0.2 - k * 0.4).castShadow = false; }
        break;
      }
      case 'shelf': {
        add(g, B(w, 2.2, d), wood, 0, 1.1);
        const long = item.d > item.w, L = long ? item.d : item.w;
        for (let y = 0; y < 4; y++) for (let k = 0; k < Math.floor(L / 0.12); k++) {
          const c = ['#8a2335', '#2a4a6a', '#e8d8b0', '#3a5a3a', '#c89040'][Math.floor(rnd() * 5)];
          const bk = add(g, B(long ? 0.2 : 0.08, 0.3, long ? 0.08 : 0.2), std(c, 0.8), long ? 0.22 * (item.x < -14 ? 1 : -1) : -L / 2 + 0.08 + k * 0.12, 0.45 + y * 0.5, long ? -L / 2 + 0.08 + k * 0.12 : -0.22);
          bk.castShadow = false;
        }
        break;
      }
      case 'counter': add(g, B(w, 1.0, d), wood, 0, 0.5); add(g, B(w + 0.06, 0.05, d + 0.06), whiteMarble, 0, 1.02); add(g, B(0.4, 0.2, 0.3), dark, -w / 2 + 0.5, 1.15, 0); break;
      case 'postcards': add(g, C(0.03, 0.03, 1.6, 6), metal, 0, 0.8); for (let k = 0; k < 4; k++) for (let y = 0; y < 3; y++) { const p = add(g, B(0.16, 0.22, 0.01), std(['#e8c040', '#2a5ac8', '#c84a3a', '#3a8a5a'][k], 0.8), Math.sin(k * Math.PI / 2) * 0.12, 0.8 + y * 0.28, Math.cos(k * Math.PI / 2) * 0.12); p.rotation.y = k * Math.PI / 2; p.castShadow = false; } break;
      case 'coatrack': {
        add(g, C(0.02, 0.02, w, 6), metal, 0, 1.7, 0).rotation.z = Math.PI / 2;
        for (const a of [-1, 1]) add(g, C(0.03, 0.03, 1.75, 6), metal, a * (w / 2 - 0.05), 0.875, 0);
        for (let k = 0; k < Math.floor(w / 0.22); k++) { const coat = add(g, B(0.12, 1.0, d - 0.06), std(['#2a2a30', '#5a3a2a', '#8a2335', '#2a4a6a', '#e8e0d0', '#3a5a3a'][k % 6], 0.95), -w / 2 + 0.2 + k * 0.22, 1.15, 0); coat.castShadow = false; }
        break;
      }
      case 'bench': {
        // A gallery bench: dark leather seat on brass legs.
        add(turned, B(item.w, 0.1, item.d), std('#2a1a14', 0.6), 0, 0.4);
        for (const a of [-1, 1]) for (const b of [-1, 1]) add(turned, C(0.03, 0.03, 0.36, 6), brass, a * (item.w / 2 - 0.1), 0.18, b * (item.d / 2 - 0.08));
        break;
      }
      case 'bar': {
        add(g, B(w, 1.05, d), wood, 0, 0.525); add(g, B(w + 0.1, 0.05, d + 0.08), whiteMarble, 0, 1.07);
        // The coffee machine and cups on the bar, bottles on the wall behind.
        add(g, B(0.5, 0.45, 0.7), metal, 0, 1.32, -1.6);
        for (let k = 0; k < 6; k++) add(g, C(0.04, 0.035, 0.08, 10), white, 0, 1.13, -0.6 + k * 0.22).castShadow = false;
        lightsAt.push([x + 1.2, 2.8, z, '#ffd090', 4, 8]);
        break;
      }
      case 'cafetable': {
        add(g, C(w / 2, w / 2, 0.04, 20), whiteMarble, 0, 0.74); add(g, C(0.04, 0.05, 0.72, 8), iron, 0, 0.36); add(g, C(0.22, 0.24, 0.03, 14), iron, 0, 0.015);
        add(g, C(0.045, 0.04, 0.08, 10), white, 0.12, 0.8, 0.08).castShadow = false; add(g, C(0.07, 0.07, 0.01, 12), white, 0.12, 0.765, 0.08).castShadow = false;
        break;
      }
      case 'chair': add(turned, B(0.44, 0.05, 0.44), wood, 0, 0.44); add(turned, B(0.44, 0.48, 0.05), wood, 0, 0.71, -0.2); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(turned, B(0.035, 0.44, 0.035), iron, a * 0.19, 0.22, b * 0.19); break;
      case 'easel': {
        for (const a of [-1, 1]) { const leg = add(g, B(0.05, 1.9, 0.05), lightWood, a * 0.45, 0.95, 0); leg.rotation.z = -a * 0.12; }
        const back = add(g, B(0.05, 1.8, 0.05), lightWood, 0, 0.9, -0.35); back.rotation.x = 0.2;
        add(g, B(1.1, 0.05, 0.12), lightWood, 0, 0.75, 0.05);
        const canvasMesh = hang(g, new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.8), new THREE.MeshStandardMaterial({ map: artTexture('bodegon', 384, 300), roughness: 0.7 })));
        canvasMesh.position.set(0, 1.2, 0.09); canvasMesh.rotation.x = -0.1;
        break;
      }
      case 'worktable': add(g, B(w, 0.06, d), lightWood, 0, 0.88); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, B(0.07, 0.86, 0.07), iron, a * (w / 2 - 0.08), 0.43, b * (d / 2 - 0.08));
        for (let k = 0; k < 6; k++) add(g, C(0.04, 0.04, 0.12, 8), std(['#c8a050', '#e8e0c8', '#4a6a8a'][k % 3], 0.5), -0.9 + k * 0.32, 0.97, 0.15).castShadow = false;
        add(g, B(0.4, 0.02, 0.3), std('#f2ece0', 0.9), 0.4, 0.92, -0.2).castShadow = false;
        break;
      case 'cabinet': add(g, B(w, 1.9, d), std('#d8dcd8', 0.5, 0.3), 0, 0.95); add(g, B(0.02, 1.7, 0.02), dark, w / 2 + 0.01, 0.95, 0).castShadow = false; add(g, B(0.04, 0.2, 0.3), std('#e8c040', 0.5), w / 2 + 0.02, 1.5, 0).castShadow = false; break;
      case 'lamp': {
        add(g, C(0.18, 0.2, 0.04, 14), iron, 0, 0.02); add(g, C(0.02, 0.02, 1.4, 6), iron, 0, 0.72);
        const head = add(g, C(0.16, 0.06, 0.16, 14, ), iron, 0.15, 1.42, 0); head.rotation.z = 0.6; const bulb = add(g, S(0.05, 8, 6), lampMat, 0.18, 1.36, 0); bulb.castShadow = false;
        lightsAt.push([x + 0.3, 1.5, z, '#fff0d8', 3, 5]);
        break;
      }
      case 'painting': {
        // A framed canvas on the wall, lit from above by a little brass lamp.
        const long = item.rot === 1 || item.rot === 3 ? item.w : item.w;
        const H = long * 1.25 > 2.6 ? 2.4 : long * 1.25;
        const frame = add(turned, B(long + 0.18, H + 0.18, 0.08), brass, 0, 2.0, 0); frame.castShadow = false;
        const art = hang(turned, new THREE.Mesh(new THREE.PlaneGeometry(long, H), new THREE.MeshStandardMaterial({ map: artTexture(item.art ?? 'retrato'), roughness: 0.75 })));
        art.position.set(0, 2.0, 0.045);
        if (item.art === 'azul') art.rotation.z = Math.PI; // upside down since 1990
        const lamp = add(turned, B(0.5, 0.06, 0.12), brass, 0, 2.0 + H / 2 + 0.22, 0.12); lamp.castShadow = false;
        break;
      }
      case 'statue': {
        const plinth = add(g, B(w * 0.9, 1.0, d * 0.9), whiteMarble, 0, 0.5, 0);
        plinth.castShadow = true;
        if (item.art === 'abrazo') {
          // «El abrazo» (Matilde Roca, 1931): two bronze figures holding each other.
          for (const s of [-1, 1]) {
            add(g, C(0.16, 0.22, 1.2, 10), bronze, s * 0.16, 1.6, 0);
            add(g, S(0.12, 10, 8), bronze, s * 0.13, 2.35, 0);
            const arm = add(g, C(0.05, 0.05, 0.5, 6), bronze, s * 0.02, 1.95, 0.1); arm.rotation.z = Math.PI / 2 + s * 0.2; arm.castShadow = false;
          }
          lightsAt.push([x, 4.0, z + 1.5, '#fff0d0', 6, 9]);
        } else {
          add(g, C(0.14, 0.2, 1.3, 10), whiteMarble, 0, 1.65, 0);
          add(g, S(0.12, 10, 8), whiteMarble, 0, 2.42, 0);
          const arm = add(g, C(0.045, 0.045, 0.55, 6), whiteMarble, 0.18, 2.05, 0); arm.rotation.z = item.art === 'atleta' ? -2.4 : -0.3; arm.castShadow = false;
        }
        break;
      }
      case 'pot': add(g, C(w / 2, w / 2 - 0.1, 0.6, 12), terracotta, 0, 0.3); add(g, C(0.05, 0.06, 0.8, 6), std('#5a4a3a', 0.95), 0, 0.9); { const c = add(g, S(0.55, 10, 8), leaf, 0, 1.6, 0); c.castShadow = false; for (let k = 0; k < 6; k++) add(g, S(0.06, 6, 5), std('#e8862a', 0.6), Math.sin(k) * 0.45, 1.5 + (k % 3) * 0.15, Math.cos(k) * 0.45).castShadow = false; } break;
      case 'vitrine': {
        // A glass case on a wooden base, with its treasure lit inside.
        add(g, B(w, 0.9, d), wood, 0, 0.45);
        add(g, B(w - 0.04, 0.8, d - 0.04), glassMat, 0, 1.3, 0).castShadow = false;
        add(g, B(w, 0.04, d), brass, 0, 1.72, 0).castShadow = false;
        if (item.art === 'caballito') {
          // The little clay horse, two thousand years old.
          const clay = std('#b06a44', 0.85);
          const body = add(g, S(0.09, 10, 8), clay, 0, 1.08, 0); body.scale.set(1.8, 0.9, 0.9); body.castShadow = false;
          add(g, S(0.05, 8, 6), clay, 0.15, 1.16, 0).castShadow = false;
          for (const [a, b] of [[-0.09, -0.05], [-0.09, 0.05], [0.09, -0.05], [0.09, 0.05]]) add(g, C(0.018, 0.018, 0.12, 6), clay, a, 0.97, b).castShadow = false;
        } else if (item.art === 'cabeza') {
          // The «Cabeza de Valdelira»: a plaster copy since 1939.
          add(g, C(0.08, 0.1, 0.12, 10), whiteMarble, 0, 0.96, 0).castShadow = false;
          const head = add(g, S(0.14, 14, 10), std('#f4f0e8', 0.6), 0, 1.16, 0); head.scale.set(0.85, 1.15, 0.95); head.castShadow = false;
        } else {
          // Doña Pilar's music box, with its little dancer.
          add(g, B(0.3, 0.14, 0.22), wood, 0, 0.97, 0).castShadow = false;
          add(g, C(0.012, 0.03, 0.14, 8), std('#f2eae0', 0.4), 0, 1.11, 0).castShadow = false;
          add(g, S(0.022, 8, 6), std('#f2eae0', 0.4), 0, 1.2, 0).castShadow = false;
        }
        lightsAt.push([x, 2.2, z, '#fff4e0', 2, 3.5]);
        break;
      }
      case 'mosaic': { const m = hang(g, new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: mosaicTexture(), roughness: 0.6 }))); m.rotation.x = -Math.PI / 2; m.position.y = 0.025; m.receiveShadow = true; m.castShadow = false;
        add(g, B(w + 0.3, 0.03, 0.12), brass, 0, 0.015, d / 2 + 0.1).castShadow = false; break; }
      case 'amphora': {
        const pts = [[0.02, 0], [0.14, 0.08], [0.24, 0.35], [0.22, 0.6], [0.1, 0.78], [0.08, 0.9], [0.12, 0.95]].map(([r, y]) => new THREE.Vector2(r, y));
        add(g, new THREE.LatheGeometry(pts, 14), terracotta, 0, 0.1); add(g, C(0.22, 0.26, 0.1, 12), stone, 0, 0.05);
        break;
      }
      case 'tapestry': {
        const long = item.rot === 1 || item.rot === 3 ? item.d : item.w;
        const m = hang(turned, new THREE.Mesh(new THREE.PlaneGeometry(item.rot ? item.w : long, 3.0), new THREE.MeshStandardMaterial({ map: tapestryTexture(item.x * 13), roughness: 1 })));
        m.position.set(0, 2.2, 0.04);
        if (item.rot === 1) m.scale.x = (item.w > 1 ? 1 : item.d / Math.max(0.12, item.w));
        add(turned, C(0.03, 0.03, (item.rot ? item.d : item.w) + 0.4, 6), brass, 0, 3.75, 0.05).rotation.z = Math.PI / 2;
        break;
      }
      case 'clock': {
        // The grandfather clock of the tapestry room, stopped at ten past four.
        add(g, B(w, 2.1, d), wood, 0, 1.05);
        const dial = hang(g, new THREE.Mesh(new THREE.CircleGeometry(0.22, 24), new THREE.MeshStandardMaterial({ map: canvas(128, 128, ctx => { ctx.fillStyle = '#f2ead8'; ctx.beginPath(); ctx.arc(64, 64, 62, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(64, 64); ctx.lineTo(64 + 30 * Math.sin(4.17 / 12 * Math.PI * 2), 64 - 30 * Math.cos(4.17 / 12 * Math.PI * 2)); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(64, 64); ctx.lineTo(64 + 46 * Math.sin(10 / 60 * Math.PI * 2), 64 - 46 * Math.cos(10 / 60 * Math.PI * 2)); ctx.stroke(); }), roughness: 0.6 })));
        dial.position.set(0, 1.75, d / 2 + 0.01);
        const pend = new THREE.Group(); pend.position.set(0, 1.45, d / 2 + 0.02); g.add(pend); anim.pendulum = pend;
        add(pend, B(0.02, 0.6, 0.01), brass, 0, -0.3, 0).castShadow = false; add(pend, C(0.07, 0.07, 0.02, 14), brass, 0, -0.62, 0).rotation.x = Math.PI / 2;
        break;
      }
      case 'trex': {
        // The tyrannosaurus: a skeleton on a low plinth, head to the east, tail to the west.
        add(g, B(w, 0.3, d), stone, 0, 0.15, 0);
        const spine = new THREE.CatmullRomCurve3([new THREE.Vector3(-w / 2 + 0.2, 1.0, 0), new THREE.Vector3(-1.4, 1.9, 0), new THREE.Vector3(0.2, 2.5, 0), new THREE.Vector3(1.8, 2.7, 0), new THREE.Vector3(2.6, 2.9, 0)]);
        add(g, new THREE.TubeGeometry(spine, 32, 0.09, 8, false), bone, 0, 0, 0);
        for (let k = 0; k < 9; k++) { const t = 0.4 + k * 0.05, p = spine.getPoint(t); const rib = add(g, new THREE.TorusGeometry(0.42 - Math.abs(k - 4) * 0.04, 0.03, 5, 12, Math.PI), bone, p.x, p.y - 0.02, 0); rib.rotation.set(0, Math.PI / 2, Math.PI); rib.castShadow = false; }
        const skull = add(g, B(0.95, 0.45, 0.38), bone, 2.85, 3.0, 0); skull.rotation.z = -0.15;
        add(g, B(0.8, 0.12, 0.32), bone, 2.9, 2.72, 0).rotation.z = -0.3;
        for (const s of [-1, 1]) {
          const thigh = add(g, C(0.1, 0.08, 1.2, 8), bone, 0.3, 1.75, s * 0.3); thigh.rotation.z = 0.35;
          const shin = add(g, C(0.07, 0.06, 1.25, 8), bone, 0.15, 0.85, s * 0.32); shin.rotation.z = -0.25;
          add(g, B(0.5, 0.08, 0.2), bone, 0.3, 0.34, s * 0.32);
          const arm = add(g, C(0.03, 0.03, 0.35, 6), bone, 2.0, 2.35, s * 0.25); arm.rotation.z = 0.9; arm.castShadow = false;
        }
        break;
      }
      case 'diplodocus': {
        add(g, B(w, 0.3, d), stone, 0, 0.15, 0);
        const spine = new THREE.CatmullRomCurve3([new THREE.Vector3(-w / 2 + 0.2, 0.7, 0), new THREE.Vector3(-1.8, 1.9, 0), new THREE.Vector3(0, 2.6, 0), new THREE.Vector3(1.8, 3.2, 0), new THREE.Vector3(3.0, 3.9, 0), new THREE.Vector3(w / 2 - 0.25, 4.15, 0)]);
        add(g, new THREE.TubeGeometry(spine, 40, 0.08, 8, false), bone, 0, 0, 0);
        for (let k = 0; k < 8; k++) { const p = spine.getPoint(0.3 + k * 0.04); const rib = add(g, new THREE.TorusGeometry(0.5 - Math.abs(k - 3.5) * 0.05, 0.03, 5, 12, Math.PI), bone, p.x, p.y - 0.02, 0); rib.rotation.set(0, Math.PI / 2, Math.PI); rib.castShadow = false; }
        add(g, B(0.4, 0.18, 0.2), bone, w / 2 - 0.15, 4.2, 0);
        for (const [a, s] of [[-0.9, -1], [-0.9, 1], [0.9, -1], [0.9, 1]] as [number, number][]) add(g, C(0.1, 0.08, 2.3, 8), bone, a, 1.4, s * 0.45);
        break;
      }
      case 'lectern': add(g, B(0.36, 1.0, 0.3), wood, 0, 0.5); { const top = add(g, B(0.56, 0.05, 0.42), wood, 0, 1.06, 0); top.rotation.x = 0.25; } add(g, C(0.01, 0.01, 0.3, 6), metal, 0, 1.25, 0.05).castShadow = false; break;
      case 'cart': {
        // Esperanza's cleaning cart: bucket, mop, bottles.
        add(g, B(w, 0.04, d), std('#3a5a8a', 0.6), 0, 0.2); add(g, B(w, 0.04, d), std('#3a5a8a', 0.6), 0, 0.8);
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, C(0.015, 0.015, 0.8, 6), metal, a * (w / 2 - 0.04), 0.5, b * (d / 2 - 0.04));
        add(g, C(0.14, 0.12, 0.25, 12), std('#e8c040', 0.6), 0, 0.35, 0.2); add(g, C(0.015, 0.015, 1.3, 6), lightWood, 0, 0.9, 0.2);
        for (let k = 0; k < 3; k++) add(g, C(0.035, 0.035, 0.2, 8), std(['#3a8ac8', '#e84a3a', '#5ac85a'][k], 0.5), -0.15 + k * 0.15, 0.92, -0.25).castShadow = false;
        break;
      }
      case 'rack': {
        const long = item.d > item.w, L = long ? item.d : item.w;
        const inner = new THREE.Group(); inner.rotation.y = long ? 0 : Math.PI / 2; g.add(inner);
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(inner, B(0.05, 2.4, 0.05), metal, a * 0.36, 1.2, b * (L / 2 - 0.03));
        for (const y of [0.1, 0.8, 1.5, 2.2]) add(inner, B(0.76, 0.03, L), metal, 0, y, 0).castShadow = false;
        for (const y of [0.1, 0.8, 1.5]) for (let k = 0; k < Math.floor(L / 0.6); k++) add(inner, B(0.5, 0.36 + rnd() * 0.2, 0.45), std(rnd() < 0.7 ? '#b89a6a' : '#8a7a6a', 0.95), 0, y + 0.22, -L / 2 + 0.35 + k * 0.6).castShadow = false;
        break;
      }
      case 'crate': {
        add(g, B(w, 0.8, d), lightWood, 0, 0.4);
        const label = hang(g, new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.3), new THREE.MeshBasicMaterial({ map: sign('FRÁGIL · 1936', '#c8a87a', '#2a1a10', 512, 192) })));
        label.position.set(0, 0.45, d / 2 + 0.01);
        break;
      }
      case 'chest': add(g, B(w, 0.85, d), wood, 0, 0.425); for (let k = 0; k < 5; k++) add(g, B(w + 0.01, 0.02, d - 0.2), dark, 0, 0.15 + k * 0.15, 0).castShadow = false; break;
      case 'stairhead': {
        // The little stone house over the stairs up to the roof, with its door open.
        add(g, B(w, 2.8, d), stone, 0, 1.4); add(g, B(w + 0.3, 0.2, d + 0.3), stone, 0, 2.9, 0).castShadow = false;
        add(g, B(1.0, 2.0, 0.04), dark, 0, 1.0, -d / 2 - 0.01).castShadow = false;
        lightsAt.push([x, 2.6, z - 1.8, '#ffe0b0', 3, 6]);
        break;
      }
      case 'telescope': {
        for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2; const leg = add(g, C(0.015, 0.02, 1.3, 6), iron, Math.sin(a) * 0.15, 0.62, Math.cos(a) * 0.15); leg.rotation.set(Math.cos(a) * 0.2, 0, -Math.sin(a) * 0.2); }
        const tube = add(g, C(0.06, 0.08, 0.8, 10), brass, 0, 1.4, -0.1); tube.rotation.x = 1.1;
        break;
      }
      default: add(g, B(w, 0.8, d), dark, 0, 0.4);
    }
  }

  // ------------------------------------------------------------ lights
  // Chandeliers in the rooms, the bar of the café, the lamps of the square, the cases.
  const lamps: { light: THREE.PointLight; base: number }[] = [];
  const lampSpots: [number, number, number, string, number, number][] = [
    [0, 4.0, 8, '#ffe0b0', 8, 14], [-21, 4.0, -5, '#ffe8c8', 8, 16], [21, 4.0, -5, '#ffe8c8', 7, 15], [-25, 4.0, -21, '#ffc890', 5, 12],
    [-3, 4.0, -21, '#e8f0ff', 8, 18], [16, 4.0, -21, '#fff0d8', 4, 10], [-25, 4.0, 8, '#ffd8a0', 6, 12], [25, 4.0, 8, '#fff4e8', 6, 12],
    [-12, 4.0, 8, '#ffe0b0', 4, 8], [12, 4.0, 8, '#ffe0b0', 4, 8], [28, 2.6, -21, '#ffe0b0', 3, 10],
    ...lightsAt,
  ];
  for (const [x, y, z, color, intensity, range] of lampSpots) {
    if (opts.low && intensity < 4) continue;
    const l = new THREE.PointLight(color, intensity, range, 1.6);
    l.position.set(x, y, z); world.add(l); lamps.push({ light: l, base: intensity });
    if (y >= 4.0) {
      // A brass chandelier hanging from the ceiling.
      add(statics, C(0.01, 0.01, 0.35, 4), brass, x, y + 0.22, z).castShadow = false;
      add(statics, new THREE.TorusGeometry(0.32, 0.025, 6, 16), brass, x, y, z).rotation.x = Math.PI / 2;
      for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; add(statics, S(0.05, 8, 6), lampMat, x + Math.sin(a) * 0.32, y + 0.06, z + Math.cos(a) * 0.32).castShadow = false; }
    }
  }

  if (real) fitSurfaces(world);
  batchStatic(statics, keep);

  // ------------------------------------------------------------ people
  const npcs: Npc[] = [];
  // Realistic bodies sit a little lower than the simple ones: lift them so their shoes stay on the floor
  // and they sit on the bench, not in it (checked vertex by vertex in the browser).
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
    npcs.push({ person, x: c.x, z: c.z, y: any.y ?? 0, heading: c.heading, baseMood: any.mood ?? 'neutral', seated: Boolean(any.seat), talk: talk ? String(i) : undefined, key: talk ? undefined : `museos-${i}`, body: look.body, seed: (talk ? 300 : 500) + i, queue: !talk && c.z > 14 });
  });
  crowd(CROWD, true);
  crowd(FILLERS, false);
  const movers: Mover[] = [];
  WALKERS.forEach((walker, i) => {
    const person = makePerson(walker.look as Look, 'stand', {});
    if ((walker as Walker & { carry?: boolean }).carry) {
      // The waiter's tray: two cups of hot chocolate and a plate of churros.
      const held = new THREE.Group(); held.position.set(0, 1.0, 0.34); person.root.add(held);
      add(held, C(0.2, 0.2, 0.02, 16), metal).castShadow = false;
      for (const s of [-1, 1]) add(held, C(0.045, 0.04, 0.09, 10), white, s * 0.09, 0.055, 0.04).castShadow = false;
      add(held, B(0.14, 0.03, 0.06), std('#c89040', 0.8), 0, 0.03, -0.08).castShadow = false;
    }
    world.add(person.root);
    movers.push({ walker, person, offset: i * 13.7, x: walker.path[0][0], z: walker.path[0][1], body: (walker.look as Look).body, seed: 900 + i * 3, key: `paseo-${i}` });
  });

  const spots = SCENES.map(s => { const spot = buildSpot(s.id, s.spot.x, s.spot.z); world.add(spot.group); return spot; });

  // ------------------------------------------------------------ the sky
  const sky = new THREE.Group(); sky.name = 'cielo'; scene.add(sky);
  const dome = skyDome(); sky.add(dome.dome);
  const town = city(opts.low); world.add(town);
  const dot = dotTexture();
  const STARS = opts.low ? 300 : 900;
  const starPos = new Float32Array(STARS * 3);
  { const r3 = random(1752); for (let i = 0; i < STARS; i++) { const a = r3() * Math.PI * 2, y = 0.15 + r3() * 0.85, rr = Math.sqrt(1 - y * y); starPos.set([Math.cos(a) * rr * SKY_R * 0.95, y * SKY_R * 0.95, Math.sin(a) * rr * SKY_R * 0.95], i * 3); } }
  const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ color: '#ffffff', size: 1.8, map: dot, transparent: true, opacity: 0.5, depthWrite: false, fog: false, sizeAttenuation: false });
  const stars = new THREE.Points(starGeo, starMat); stars.renderOrder = -3; stars.frustumCulled = false; sky.add(stars);
  // The moon over the cathedral.
  const moon = new THREE.Mesh(new THREE.CircleGeometry(9, 24), new THREE.MeshBasicMaterial({ color: '#f2ead0', fog: false }));
  moon.position.set(-120, 150, -330); moon.lookAt(0, 0, 0); sky.add(moon);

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
    starMat.opacity = 0.35 + Math.min(1, k) * 0.5;
    if (scene.fog) { const fog = scene.fog as THREE.Fog; fog.color.set(k > 0.5 ? '#0e0c16' : '#1d1826'); }
    if (scene.background instanceof THREE.Color) scene.background.set(k > 0.5 ? '#0a0a12' : '#1d1826');
    // At three the rooms go dark one by one; the hall and the square stay lit for the closing.
    for (const l of lamps) l.light.intensity = l.base * (k >= 2 ? (l.light.position.z > 2 ? 1 : 0.35) : 1);
  }
  applySky();
  function setSky(phase: number) { k = Number.isFinite(phase) ? Math.max(0, Math.min(2, phase)) : 0; applySky(); }
  // The queue goes in and the rooms empty as the night goes on.
  function setCrowd(level: number) {
    const v = Number.isFinite(level) ? level : 1;
    for (const n of npcs) if (n.key) n.hidden = n.queue ? v < 0.6 : v < 0.3 && n.seed % 2 === 0;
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
    // The pendulum hangs still: the clock stopped at ten past four (until Don Casimiro mends it).
    if (anim.pendulum) anim.pendulum.rotation.z = 0;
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
