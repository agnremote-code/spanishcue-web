// Mercado Central de Almadena · the scenes of every level, loaded on demand (one chunk
// per level, so the Worker and the first paint never carry them). A0 is
// bilingual: every text is { es, en }; A1 keeps its scene words as { es, en };
// the rest is Spanish only.
// The server build (import.meta.env.SSR) gets no scenes: they only load in the browser, as in app/escucha-3d/loaders.ts.
export const LOADERS = import.meta.env?.SSR ? {} : {
  A0: () => import('./levels/a0.mjs'),
  A1: () => import('./levels/a1.mjs'),
  A2: () => import('./levels/a2.mjs'),
  B1: () => import('./levels/b1.mjs'),
  B2: () => import('./levels/b2.mjs'),
  C1: () => import('./levels/c1.mjs'),
  C2: () => import('./levels/c2.mjs'),
};
export const loadLevel = (level) => (LOADERS[level] ? LOADERS[level]().then((m) => m.default) : Promise.reject(new Error(`Unknown level ${level}`)));

// The seven levels (labels only, no scene text).
export const LEVELS = [
  { id: 'A0', label: 'A0', hint: 'Español e inglés, frase a frase' },
  { id: 'A1', label: 'A1', hint: 'Los puestos, la comida y la hora' },
  { id: 'A2', label: 'A2', hint: 'Comprar, describir y proponer' },
  { id: 'B1', label: 'B1', hint: 'Contar, opinar y negociar' },
  { id: 'B2', label: 'B2', hint: 'Hipótesis, matices y mediación' },
  { id: 'C1', label: 'C1', hint: 'Oficio, herencia y decisiones' },
  { id: 'C2', label: 'C2', hint: 'La voz del mercado: registros y tesis' },
];
