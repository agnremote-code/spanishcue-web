// «Habla ya» series (2026-12-08): survival-Spanish classes built around one real mission.
export type Bi = { es: string; en: string };
export type Ojo = { mal: string; bien: string; por: Bi };
/** One first-person option; `ella` is the feminine sentence when it changes. */
export type Opcion = { es: string; en: string; ella?: string };
/** «Arma tu frase» (Ale 2026-12-08): the student builds HIS OWN sentences, always with «yo». */
export type Parte =
  | { tipo: 'chips'; id: string; label: Bi; opciones: Opcion[] }
  | { tipo: 'gustos'; id: string; label: Bi; opciones: Opcion[] }
  | { tipo: 'texto'; id: string; label: Bi; plantilla: string; en: string; ejemplo: string; opcional?: boolean; deletrear?: boolean }
  | { tipo: 'pais'; id: string; label: Bi }
  | { tipo: 'edad'; id: string; label: Bi }
  /** A number picked with the counter Ale loves, spelt out inside a first-person sentence ({n}). */
  | { tipo: 'cantidad'; id: string; label: Bi; plantilla: string; en: string; min: number; max: number; step: number; inicial: number };
/** One line of a short real-life dialogue; `quien` is the speaker shown on the left. */
export type Linea2 = { quien: string; es: string; en: string };
export type Bloque = {
  id: string; icon: string; titulo: Bi; meta: Bi; frases: Bi[]; ojo: Ojo[]; dato?: Bi;
  arma?: Parte[]; habla: Bi[];
  /** A short real-life exchange the student listens to before speaking. */
  dialogo?: Linea2[];
  alfabeto?: string[];
  nacionalidades?: { pais: string; el: string; ella: string }[];
  profesiones?: { el: string; ella: string; en: string }[];
  numeros?: { base: string[]; decenas: Record<string, string>; centenas?: Record<string, string>; reglas: Bi[]; max?: number; inicial?: number; step?: number };
};
export type Roleplay = { id: string; icon: string; titulo: Bi; escena: Bi; profe: Bi; pasos: Bi[] };
/** «Paso a paso» (Ale 2026-12-09): one big question per screen, the answer pattern with a blank and the introduction growing below. */
export type Paso = {
  pregunta: Bi; modelo: string; en: string; ejemplos: string[]; /** Clickable 0–100 chart with a pop-up (Ale 2026-12-09: «no saben los números»). */ tabla?: boolean;
  /** Ready answers to fill the blank, grouped, each with audio (Ale 2026-12-10: «no saben cómo negar», soltero, divorciado…). */
  opciones?: { label: Bi; items: Opcion[] }[];
  /** One-line tip under the pattern (e.g. how to say no). */
  nota?: Bi;
  /** Opens a new paragraph of the final introduction, with its title (Ale 2026-12-10: four paragraphs). */
  parrafo?: Bi;
  /** Shows the whole alphabet with audio + «type your name» letter tiles (Ale 2026-12-11: spelling). */
  alfabeto?: boolean;
  /** Calendar help (Ale 2026-12-11: «¿cómo se supone que saben meses, días y números?»): months and weekdays
   *  with audio, plus days 1–31 that build the date sentence. */
  calendario?: { meses: Bi[]; semana: Bi[] };
  /** Price/number slider with audio (uses the class's `numeros`); `{n}` in `frase` becomes the number in words. */
  contador?: { frase: string; en: string; inicial?: number };
  /** Key word in English for the «solo con palabras clave» slide after «Todo junto» (Ale 2026-12-11). */
  clave?: Bi;
};
/** Labels of «Paso a paso» for classes that are not an introduction (restaurant: «Mi pedido»). */
export type PasosTexto = { caja: string; tag: string; final: Bi };
export type HablaYaContent = {
  pasos?: Paso[];
  pasosTexto?: PasosTexto;
  serie: Bi; numero: number; titulo: Bi; lema: Bi; mision: Bi; paraQuien: Bi; logros: Bi[];
  bloques: Bloque[]; roleplays: Roleplay[]; despedida?: Bi;
  /** Titles of the slide that gathers the student's own lines («Tu presentación», «Tu pedido»…). */
  tuyo?: { tag: string; titulo: Bi; sub: Bi; escuchar: string };
  /** «¿Qué te dicen?»: real questions people ask; a wheel picks one and the student answers about himself. */
  ruleta?: { titulo: Bi; sub: Bi; preguntas: (Bi & { pista?: Bi })[] };
  duracion?: string;
  desafio: { segundos: number; titulo: Bi; consigna: Bi; checklist: Bi[]; vuelta: Bi; preguntas: Bi[] };
  siguiente: Bi;
};
export type HablaYaMeta = { slug: string; title: string; accent: string };

/** Spanish words for 0–1000, built from the class's own number table. */
export function numberWord(n: number, numeros: NonNullable<Bloque['numeros']>): string {
  if (n >= 100 && numeros.centenas) {
    if (n === 100) return numeros.decenas['100'] ?? 'cien';
    if (n >= 1000) return numeros.centenas['1000'] ?? 'mil';
    const hundreds = Math.floor(n / 100) * 100;
    const rest = n % 100;
    const head = numeros.centenas[String(hundreds)];
    return rest ? `${head} ${numberWord(rest, numeros)}` : head === 'ciento' ? 'cien' : head;
  }
  if (n < 30) return numeros.base[n];
  const tens = Math.floor(n / 10) * 10;
  const unit = n % 10;
  const ten = numeros.decenas[String(tens)];
  return unit ? `${ten} y ${numeros.base[unit]}` : ten;
}

/** With «años», uno shortens: veintiún años, treinta y un años. */
export function ageWord(n: number, numeros: NonNullable<Bloque['numeros']>): string {
  const word = numberWord(n, numeros);
  return word.replace(/veintiuno$/, 'veintiún').replace(/ y uno$/, ' y un').replace(/^uno$/, 'un');
}
