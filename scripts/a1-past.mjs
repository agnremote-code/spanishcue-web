// The shared A1 past-form detector. A1 is present tense across SpanishCue
// (app/autoestudio/curriculum/objectives/a1.ts: «hoy, primero, después»,
// «ir a» + infinitive, «querer/poder/tener que» + infinitive; past tenses
// start at A2). Used by scripts/check-boda.mjs and scripts/a1-lint.mjs.
//
// It catches preterites in -aste, -iste, -aron, -ieron and an accented final
// -ó, the common strong preterites and past forms of ser, estar, tener, hacer,
// decir, poder and haber, and the present perfect (he/ha/han… + -ado/-ido).
// Words such as «triste» and «chiste» end like a preterite but are not verbs,
// so they are allowed by name. Known gaps: regular first-person preterites
// (-é, -í) and -aba / -ía imperfects are not caught, because their forms
// collide with A1 vocabulary (café, aquí, día, tía); «viste» is allowed
// because it is also the present of «vestir». Fixed chunks that one scene
// needs (La boda's «murió») are allowed per file by the caller, never here.
const PAST_A1 = /(?<![\p{L}])(\p{L}+(?:aste|iste|aron|ieron|ó)|eras|era|eran|estuvo|estuviste|estuvimos|estaba|estabas|fue|fuiste|fuimos|fueron|tuvo|tuviste|tuvimos|tuve|hizo|hice|hiciste|dijo|dije|dijiste|puso|pudo|quiso|supo|trajo|hubo|había|habías|(?:he|has|ha|hemos|han)\s+\p{L}+(?:ado|ido))(?![\p{L}])/giu;
const PAST_A1_OK = new Set(['triste', 'tristes', 'chiste', 'chistes', 'existe', 'insiste', 'consiste', 'resiste', 'viste', 'alpiste', 'contraste', 'despiste', 'quiste', 'capó', 'dominó', 'bistró']);

// Past forms in `text`, minus the global allowlist and the caller's `fixed`
// words (lower-case). Returns the matched tokens in order.
export function pastForms(text, fixed = []) {
  const allowed = new Set(fixed.map((w) => w.toLocaleLowerCase('es')));
  return [...String(text).matchAll(PAST_A1)].map((m) => m[1]).filter((t) => {
    const lower = t.toLocaleLowerCase('es');
    return !PAST_A1_OK.has(lower) && !allowed.has(lower);
  });
}
