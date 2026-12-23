'use client';
import { createContext, Fragment, useContext, type ReactNode } from 'react';

import type { ByMode, Tone, VisualKey } from './types';

export type Mode = 'teacher' | 'self';
export type LiveSettings = { english: boolean; dict?: Readonly<Record<string, string>>; mode: Mode; legend: { tone: Tone; label: string }[]; optionNotes: Record<string, string>; go: (stage: number, step: number) => void; scenes?: Partial<Record<VisualKey, ReactNode>> };
export const LiveContext = createContext<LiveSettings>({ english: false, mode: 'teacher', legend: [], optionNotes: {}, go: () => {} });
export const useLive = () => useContext(LiveContext);

const token = /(\*\*[^*]+\*\*|\[\[[^\]|]+\|[a-z]+\]\])/g;

/** **bold** and [[marked words|tone]]. `onMark` turns marks into buttons (explore). */
export function Rich({ text, marks = true, onMark, active }: { text: string; marks?: boolean; onMark?: (text: string) => void; active?: string }) {
  return <>{text.split(token).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) return <b key={index}>{part.slice(2, -2)}</b>;
    const mark = /^\[\[([^\]|]+)\|([a-z]+)\]\]$/.exec(part);
    if (!mark) return <Fragment key={index}>{part}</Fragment>;
    if (!marks) return <Fragment key={index}>{mark[1]}</Fragment>;
    if (onMark) return <button type="button" key={index} data-mark={mark[1]} aria-pressed={active === mark[1]} className={`gl-mark gl-mark-button gl-tone-${mark[2]}`} onClick={() => onMark(mark[1])}>{mark[1]}</button>;
    return <mark key={index} className={`gl-mark gl-tone-${mark[2]}`}>{mark[1]}</mark>;
  })}</>;
}

/** Plain text of a rich string (for labels and comparisons). */
export const plain = (text: string) => text.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[\[([^\]|]+)\|[a-z]+\]\]/g, '$1');

/** Fixed interface words of the live class, for the EN help. */
export const UI_EN: Readonly<Record<string, string>> = {
  '✓ Correcto.': '✓ Correct.', 'Todavía no.': 'Not yet.', 'Mostrar respuestas': 'Show answers', 'Ocultar respuestas': 'Hide answers',
  'Vuelve a leer la frase y prueba otra opción.': 'Read the sentence again and try another option.',
  'Vuelve a leer la frase y piensa en lo que significa.': 'Read the sentence again and think about what it means.',
  'Lee la respuesta completa y piensa en lo que quiere decir la persona.': 'Read the whole reply and think about what the person means.',
  'Hay un error. Lee la frase despacio, palabra por palabra.': 'There is a mistake. Read the sentence slowly, word by word.',
  'Revisa el verbo y las palabras que lo rodean.': 'Check the verb and the words around it.',
  'Escucha otra vez y piensa en el mensaje completo.': 'Listen again and think about the whole message.',
  'Escucha otra vez esa parte y prueba otra opción.': 'Listen to that part again and try another option.',
  'Fácil': 'Easy', 'Media': 'Medium', 'Difícil': 'Hard',
  'Está bien': 'It is correct', 'Tiene un error': 'It has a mistake', '¿Cómo se corrige?': 'How do you correct it?',
  'Esa corrección no resuelve el problema. Prueba otra.': 'That correction does not fix the problem. Try another one.',
  'Toca las palabras en orden.': 'Tap the words in order.', 'Deshacer': 'Undo', 'Empezar de nuevo': 'Start again',
  'El orden no funciona todavía. Empieza por el verbo o por la expresión de tiempo.': 'The order does not work yet. Start with the verb or the time expression.',
  'Siguiente oración →': 'Next sentence →', 'Comprobar': 'Check', 'Bien escrito.': 'Well written.',
  'Revisa la expresión de tiempo y el verbo.': 'Check the time expression and the verb.', 'Ver una respuesta posible': 'See a possible answer',
  'Expresión': 'Expression', 'Antes de escuchar': 'Before you listen', 'Las preguntas se abren cuando termina el audio.': 'The questions open when the audio ends.',
  'Abrir las preguntas ahora': 'Open the questions now', 'No puedo escuchar el audio: abrir las preguntas': 'I can’t listen to the audio: open the questions',
  'Primera escucha: la idea general': 'First listening: the general idea', 'Segunda escucha: los detalles': 'Second listening: the details',
  'Ver transcripción': 'See the transcript', 'Ocultar transcripción': 'Hide the transcript', 'Y ahora tú': 'Now it’s your turn',
  '＋ Otra pregunta sobre esto': '＋ Another question about this', 'Pista': 'Hint', 'Ejemplo de respuesta': 'Sample answer',
  'Responde en voz alta y, si quieres, escribe tu respuesta aquí.': 'Answer aloud and, if you like, write your answer here.',
  'Para el profesor': 'For the teacher', 'Siguiente pregunta →': 'Next question →', 'Terminar la conversación': 'Finish the conversation', '✓ Conversada': '✓ Done',
  'Comienzos de frase': 'Sentence starters', 'Palabras útiles': 'Useful words', 'Ver un ejemplo': 'See an example', 'Revisar mi texto': 'Check my text',
  'Después, léanlo juntos y corrijan lo que la revisión no ve.': 'Then read it together and correct what the review doesn’t catch.',
  'Revisión de las estructuras de la clase': 'Review of this class’s structures', 'Revisa estas frases': 'Check these sentences',
  'Esta revisión busca solo las estructuras de la clase y sus errores típicos. No corrige la ortografía ni el resto del texto.': 'This review only looks for the structures of this class and their typical mistakes. It doesn’t correct spelling or the rest of the text.',
  'Tus errores en esta clase': 'Your mistakes in this class', 'Repasar': 'Review',
  'No hay errores registrados: todas tus respuestas fueron correctas al primer intento.': 'No mistakes recorded: all your answers were right the first time.',
  'Todavía no hay respuestas registradas. Cuando hagas los ejercicios, aquí verás los errores para repasarlos.': 'No answers recorded yet. When you do the exercises, your mistakes will appear here so you can review them.',
  'Repetir la práctica': 'Repeat the practice', 'Empezar la clase de nuevo': 'Start the class again', 'Sí, empezar de nuevo': 'Yes, start again', 'Cancelar': 'Cancel',
  'Se borran tus respuestas de esta clase en este navegador.': 'Your answers for this class in this browser will be deleted.',
  '¿Dónde está el error?': 'Where is the mistake?', 'Sí': 'Yes', 'No': 'No', 'Probar con otra frase': 'Try another sentence',
  'Con profesor': 'With a teacher', 'Por mi cuenta': 'On my own', 'Anterior': 'Previous', 'Siguiente': 'Next', 'Gramática': 'Grammar',
  'Volver a la biblioteca': 'Back to the library', 'Ver el curso en orden': 'See the course in order', 'Continuar donde quedé': 'Continue where I left off',
  '¡Bien! Eso es.': 'Great! That’s it.', 'Casi. Lee la pista y prueba otra vez.': 'Almost. Read the hint and try again.',
};

/** The English for a Spanish line of this lesson. The lesson dictionary is the full,
 *  line-by-line translation, so it wins over an older short `en` helper written next to
 *  the Spanish (those often covered only one sentence of the paragraph). */
export const englishFor = (dict: Record<string, string> | undefined, spanish?: string, own?: string) =>
  spanish !== undefined ? dict?.[spanish] ?? own ?? UI_EN[spanish] : own;

export function useEnglish() {
  const { english, dict } = useLive();
  return (spanish?: string, own?: string) => english ? englishFor(dict, spanish, own) : undefined;
}

/** Optional English support, shown only when the learner turns it on. `of` looks the Spanish up; `tight` sits inside buttons, titles and cells;
 *  `gloss` is a short meaning beside a label pill, on the same line. */
export function English({ text, of, tight, gloss }: { text?: string; of?: string; tight?: boolean; gloss?: boolean }) {
  const line = useEnglish()(gloss && text ? undefined : of, text);
  const cls = gloss ? 'gl-en gl-en-gloss' : tight ? 'gl-en gl-en-tight' : 'gl-en';
  return line ? <small className={cls} lang="en"><Rich text={line} marks={false} /></small> : null;
}

/** The variant of a text for the current mode. */
export function useModeText(text?: ByMode) {
  const { mode } = useLive();
  return text ? text[mode] ?? text.both : undefined;
}
