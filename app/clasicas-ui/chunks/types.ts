// «Learn with Chunks» (Ale 2026-12-10): a series built on the lexical approach (Michael Lewis
// 1993; Cambridge Papers in ELT «Chunks», 2019). Students learn whole blocks of words that
// people always say together, in this order: listen to them in a real exchange first,
// notice them, repeat them aloud (shadowing), rebuild them, retrieve them from memory
// and use them in their own speech, with a spaced review plan at the end.
export type Bi = { es: string; en: string };
/** One filler of an open slot: `es` goes where the chunk has «___»; `en` is the whole sentence in English. */
export type Hueco = { es: string; en: string };
export type Chunk = {
  /** The chunk as it is said. Sentence frames carry one open slot written «___». */
  es: string;
  en: string;
  /** When and how people use it. */
  uso: Bi;
  ejemplos: Bi[];
  /** The calque learners say instead (struck through on screen) and why the chunk wins. */
  ojo?: { mal: string; por: Bi };
  /** Fillers for the open slot (substitution drill). */
  huecos?: Hueco[];
  /** A number slider fills the slot (ages, prices): the counter Ale loves. */
  numero?: { min: number; max: number; inicio: number };
  /** Guided practice (Ale 2026-12-11: «faltan muchísimas páginas»): a cue the student answers aloud
   *  with this chunk; the teacher taps to show the sentence and hear it. */
  practica?: Practica[];
  /** A simple real question that this very chunk answers, with a model answer. */
  pregunta?: PreguntaChunk;
};
export type Practica = { emoji: string; pista: Bi; di: Bi };
export type PreguntaChunk = { es: string; en: string; modelo: Bi };
/** Mini dialogue after a group of chunks: the [[marked]] chunks are hidden until tapped. */
export type Bloque = { despues: number; titulo: Bi; escena: Bi; voces: Record<string, 'f' | 'm'>; lineas: Linea[] };
export type Linea = { quien: string; /** Chunks of the lesson are marked [[like this]]. */ es: string; en: string };
export type Completa = { situacion: Bi; opciones: string[]; ok: number };
/** Deep, open, varied conversation question (Ale 2026-12-03); `chunk` = one of the lesson's chunks that fits the answer. */
/** Ale 2026-12-11: «si es básico el chunk, ¿cómo van a responder cosas tan complejas?» → every
 *  question is answerable with the lesson's chunks; `modelo` is a simple model answer. */
export type Pregunta = { es: string; en: string; chunk?: string; modelo?: Bi };
export type Tareas = { icon: string; titulo: Bi; escena: Bi; usa: string[] };
export type ChunksContent = {
  serie: Bi; numero: number; titulo: Bi; lema: Bi; nivel: string; duracion: string;
  /** Why these chunks: one sentence for the cover. */
  idea: Bi;
  /** `voces`: who is read by the female (f) or male (m) native voice. */
  dialogo: { titulo: Bi; escena: Bi; voces: Record<string, 'f' | 'm'>; lineas: Linea[] };
  chunks: Chunk[];
  /** Sentences to rebuild piece by piece (each piece is a chunk or a word). Pieces split by « | ». */
  arma: Bi[];
  completa: Completa[];
  tareas: Tareas[];
  preguntas: Pregunta[];
  bloques?: Bloque[];
  siguiente: Bi;
};
export type ChunksMeta = { slug: string; title: string; accent: string };

export const SLOT = '___';
/** «Tengo ganas de ___» + «ir a la playa» → «Tengo ganas de ir a la playa». */
export const fill = (chunk: string, filler: string) => chunk.replace(SLOT, filler).replace(/\s+([.,!?])/g, '$1');
/** What the voice says for a frame: the slot becomes a short pause. */
export const spokenChunk = (chunk: string) => chunk.replace(/,?\s*___\s*/g, '… ').replace(/…\s*([.!?])/g, '…').trim();
/** Removes the [[chunk]] marks of a dialogue line. */
export const unmark = (line: string) => line.replace(/\[\[|\]\]/g, '');
