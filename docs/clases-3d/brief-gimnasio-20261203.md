# Brief · Gimnasio La Estación (ID 292) · 2026-12-03

Ale (owner, Spanish teacher) asked for a NEW 3D conversation class set in a gym
where «el profe vaya interactuando, corrigiendo»: the student plays the new
personal trainer (the class mascot is a personal trainer). The old classic
«Entrenador personal» (ID 216) was ugly and had no questions to talk: this
class must make the student TALK a lot and feel personally touched.

## Source of truth

- `app/gimnasio-la-estacion/story.mjs`: cast (name, voice, country), the 18
  scenes in order with time (`at`), sector and cast, and `DAY.facts` (ages,
  numbers, dates). Never contradict it; never invent a different age or date.
- Template class to mirror (same file shapes): `app/nochevieja-cuenta-atras-2027/`
  (levels/*.mjs, invitados.mjs) and `app/escucha-3d/content/nochevieja/*.json`.
- Rules: `docs/clases-3d/PLAYBOOK.md` and `docs/clases-3d/LECCIONES.md`.

## The class

Monday 4 January 2027, the first Monday of the year, 07:00–21:00, in the old
Estación del Norte of Monteclaro (1912, iron and glass, last train 1998, gym
since 2015). 180 new members with New Year's resolutions; the head trainer
Marcelo broke his leg skiing on 1 January; Inés (owner) hired the student, the
new personal trainer (tracksuit, whistle, stopwatch), on 2 January. Every
circle is a client with a problem: wrong technique, injury, fear, ego, shame,
pregnancy, wheelchair, a teen wanting a miracle diet. The student instructs,
corrects, motivates and adapts. Every answer flips a row of the old split-flap
departures board (`TABLERO` in story.mjs: the three rows of each scene ARE the
three consequences: option A/B/C of every level must lead to the outcome of
row 0/1/2 of that scene, in that order). At 20:30 the final class under the
big station clock. Ramiro is the same Ramiro of the Nochevieja class (same
voice; resolutions since 2009, promised to start on 4 January).

Tone: warm, funny, sometimes moving, adult; real-life Spanish; no disclaimers;
no medical lectures. Black humour allowed lightly.

## Scene shape (levels/<lv>.mjs, `export default { <sceneId>: {...}, ... }` in STORY order)

```
{ title, line, dialogue: [[castId, text], ...2–7], ask,
  options: [ { say, reply, end, mood } ×3 ],   // say = the trainer (student), reply = client, end = consequence (matches TABLERO row i)
  drill: [ { see, say } ×3 ],                   // NEW in this class: what the trainer sees wrong (see) and the trainer's correction, an instruction ending in . or ! (say)
  talk: [ 5 questions ],                        // personal, open questions that make the student talk about THEIR life
  words: [ 4–6 key words/phrases that appear in the scene ] }
```

- `line` opens with the scene's time («Son las ocho.» / «Las ocho y media.»)
  within ±15 min of STORY `at` (the checker verifies every clock time).
- The first cast member must speak. Dialogue speakers are cast ids from
  story.mjs; C2 adds the narrator `'*El Reloj'` (the big station clock, alive
  since 1912: it saw trains, goodbyes and now bodies sweating) in EVERY scene.
- A0: every text is `{ es, en }` (talk, words, drill too). A1: words are
  `{ es, en }`, the rest Spanish. A2+: Spanish only.
- The student has NO gender: never «cansado/a», «amigo», «campeón», «solo/sola»
  about or by the student; neutral Spanish with tú (no voseo even for
  Argentine Ramiro in instructions; characters may keep their flavour but the
  guard `scripts/neutral-spanish.mjs` flags voseo forms; avoid them), no vosotros.
- Talk questions: exactly 5, never repeated anywhere on the site (exact and
  fuzzy ≥0.6 checks against every class), at most 2 of 5 about the gym itself;
  from B1 no either/or questions. They are what Ale cares about most: specific,
  personal, emotional, answerable at length.
- Word counts (line + dialogue + ask): A0 20–75 (Spanish half), A1 35–100,
  A2 55–135, B1 75–170, B2 95–205, C1 110–240, C2 125–275.
- Moods from MOODS in story.mjs; at least two different moods per scene.

## Level focus

- A0: survival commands and body parts: levanta, baja, mira, respira, para,
  bebe agua; brazos, piernas, espalda, rodillas; numbers 1–20; fixed formulas
  («¡Muy bien!», «Otra vez», «¿Te duele?»). Present tense, short sentences.
- A1: affirmative tú imperative (regular + pon, haz, ven, ten, sal, di),
  body parts, doler/gustar, series and repetitions, hours.
- A2: negative imperative (no dobles, no mires), imperative + pronouns
  (estírate, siéntate, túmbate, apóyate), tener que / hay que, pretérito for
  past injuries and habits («¿Cuándo empezó el dolor?»), frequency.
- B1: present subjunctive to advise and correct (te recomiendo que, es mejor
  que, no creo que), motivate, give reasons, talk about habits and change.
- B2: conditionals and si-clauses (si yo fuera tú, si hubieras calentado),
  correcting with tact, persuading, nuance, conflict.
- C1: health culture, body image, pressure, social media, discipline vs.
  self-care, connectors and idioms; listening questions infer intention.
- C2: told by `*El Reloj`; theses, register shifts, irony, literary voice; less
  than 30% word overlap with C1 per scene.

## Drill (corrections) examples

A1 sentadilla: `{ see: 'Camila mete las rodillas hacia dentro.', say: '¡Rodillas hacia fuera, Camila!' }`
B1 sentadilla: `{ see: 'Camila baja con la espalda redonda y mira al suelo.', say: 'Saca el pecho y mira al frente; es importante que la espalda no se doble.' }`

## Validation

- `node scripts/check-gimnasio-la-estacion.mjs <LEVEL>` must print `<LEVEL>: OK`.
- `node scripts/gimnasio-questions.mjs` (site-wide question repeats).
- Listening: `node scripts/check-escucha-3d.mjs gimnasio <LEVEL>`.
- Do NOT run git commands (no add/commit/checkout/stash). Only write your own files.
