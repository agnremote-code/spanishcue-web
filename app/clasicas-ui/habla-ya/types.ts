// «Habla ya» series (2026-12-08): survival-Spanish classes built around one real mission.
export type Bi = { es: string; en: string };
export type Ojo = { mal: string; bien: string; por: Bi };
export type Ejercicio =
  | { tipo: 'elegir'; pista?: string; pregunta: Bi; opciones: string[]; correcta: number }
  | { tipo: 'ordenar'; pregunta: Bi; palabras: string[] };
export type Bloque = {
  id: string; icon: string; titulo: Bi; meta: Bi; frases: Bi[]; ojo: Ojo[]; dato?: Bi;
  practica: Ejercicio[]; habla: Bi[];
  alfabeto?: string[];
  nacionalidades?: { pais: string; el: string; ella: string }[];
  profesiones?: { el: string; ella: string; en: string }[];
  numeros?: { base: string[]; decenas: Record<string, string>; reglas: Bi[] };
  personas?: { emoji: string; nombre: string; edad: number }[];
};
export type Roleplay = { id: string; icon: string; titulo: Bi; escena: Bi; profe: Bi; pasos: Bi[] };
export type Identidad = { emoji: string; nombre: string; de: string; vive: string; edad: number; trabajo: Bi; porque: Bi };
export type HablaYaContent = {
  serie: Bi; numero: number; titulo: Bi; lema: Bi; mision: Bi; paraQuien: Bi; logros: Bi[];
  bloques: Bloque[]; roleplays: Roleplay[]; identidades: Identidad[];
  desafio: { segundos: number; titulo: Bi; consigna: Bi; checklist: Bi[]; vuelta: Bi; preguntas: Bi[] };
  modelo: Bi[]; siguiente: Bi;
};
export type HablaYaMeta = { slug: string; title: string; accent: string };

/** Spanish words for 0–100, built from the class's own number table. */
export function numberWord(n: number, numeros: NonNullable<Bloque['numeros']>): string {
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
