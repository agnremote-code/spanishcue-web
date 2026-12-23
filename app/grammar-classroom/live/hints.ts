// Lo que lee el alumno tras una respuesta incorrecta: primero una pista que no dice la respuesta, después la regla.

/** Compares typed or built answers without case, accents, punctuation, apostrophe style or extra spaces. */
export const normalize = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘`]/g, "'").replace(/[¿?¡!.,;:«»"“”]/g, '').replace(/\s+/g, ' ').trim();

const words = (text: string) => normalize(text.replace(/\*\*|\[\[|\|[a-z]+\]\]|\]\]/g, '')).replace(/[^a-z0-9' ]/g, ' ').split(' ').filter(Boolean);

/** True when the explanation says the right option, so it cannot be shown before a second try. */
export function givesAway(why: string, options: string[], answer: number): boolean {
  const right = words(options[answer]);
  const others = options.filter((_, i) => i !== answer).map(words);
  const said = words(why);
  if (!right.length) return /\b(no|sin|nada|ninguno|ninguna)\b/i.test(why); // la opción correcta es «—»
  if (right.some(word => !others.every(other => other.includes(word)) && said.includes(word))) return true;
  return ` ${said.join(' ')} `.includes(` ${right.join(' ')} `);
}

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** The explanation with the right option blanked out, so it can point at the rule without saying the answer. */
export function masked(why: string, options: string[], answer: number): string | undefined {
  const right = words(options[answer] ?? '');
  if (!right.length) return undefined;
  const others = options.filter((_, i) => i !== answer).map(words);
  const telling = right.filter(word => !others.every(other => other.includes(word)));
  const apostrophe = (word: string) => escape(word).replace(/'/g, "['’]");
  let text = why;
  // The whole option first (as written in the lesson), then each word that tells it apart from the others.
  const whole = plainOption(options[answer]);
  // No lookbehind: older Safari cannot build it.
  const blank = (pattern: string) => { text = text.replace(new RegExp(`(^|[^\\p{L}'’])${pattern}(?![\\p{L}'’])`, 'giu'), '$1___'); };
  if (whole.length > 1) blank(apostrophe(whole.toLowerCase()));
  for (const word of telling) blank(`\\**${apostrophe(word)}\\**`);
  text = text.replace(/\*\*___\*\*/g, '___').replace(/___(\s*___)+/g, '___');
  const left = words(text.replace(/___/g, ' '));
  // «Movimiento: ___.» todavía señala la regla; «La ___.» no dice nada.
  const content = left.filter(word => !/^(el|la|los|las|lo|un|una|unos|unas|de|del|al|a|y|o|e|es|en|con|que|se)$/.test(word));
  if (text === why || !content.length || givesAway(text, options, answer)) return undefined;
  return text;
}

const plainOption = (option: string) => option.replace(/\*\*|\[\[|\|[a-z]+\]\]|\]\]/g, '').replace(/[’‘`]/g, "'").trim();

/** The explanation of a closed item as feedback for the `misses`-th wrong try. */
export function hintFor(item: { options: string[]; answer: number; why: string }, misses: number, fallback: string, note?: string): string {
  if (misses >= 2) return `Explicación: ${item.why}`;
  if (note) return note;
  if (item.why.trim().length <= 4) return fallback;
  if (!givesAway(item.why, item.options, item.answer)) return `Pista: ${item.why}`;
  const blank = masked(item.why, item.options, item.answer);
  return blank ? `Pista: ${blank}` : fallback;
}

/** Where a built or typed sentence leaves the closest accepted answer. */
export function sentenceHint(sentence: string, accept: string[]): string {
  const mine = normalize(sentence).split(' ').filter(Boolean);
  const best = accept.map(answer => {
    const target = normalize(answer).split(' ').filter(Boolean);
    let same = 0;
    while (same < target.length && same < mine.length && target[same] === mine[same]) same++;
    return { same, target };
  }).sort((a, b) => b.same - a.same)[0];
  if (!best || !best.same) return 'Mira la primera palabra: la frase empieza de otra manera.';
  const start = sentence.trim().split(/\s+/).slice(0, best.same).join(' ');
  if (best.same === best.target.length) return `Tu frase está bien hasta «${start}». Termina ahí.`;
  if (best.same === mine.length) return `«${start}» es un buen comienzo. La frase no está terminada.`;
  return `El comienzo está bien: «${start}…». Revisa la palabra siguiente.`;
}
