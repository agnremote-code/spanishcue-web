# Sampled A1 audit (G3 + G6) of non-board 3D worlds, 2026-12-02

- Auditor: Martin (CLRQO). This was a read-only run on `claude/wednesday-3d-20261202` at HEAD `36b8c4e0`. I wrote only this file.
- Scope: W49 plan item 6 (docs/board/assessments/2026-W48.md §6). It follows up the "A1 past-plot pattern" from docs/audits/non-board-sample-g3-g6-20261120.md (§4) and docs/board/transcripts/2026-11-20-friday-3d-assessment.md (item 2). The sample is **non-retroactive**. It is not a re-gate of what has shipped.
  - «HR Crisis: la empresa es un caos» (ID 258, levels A1–C1, so A1 is the entry level): all 19 A1 task blocks in full (`app/hr-crisis/misiones/m1-m2.mjs`, `m3-m4.mjs`, `m5-m6.mjs`), the A1 rubric logic (`app/hr-crisis/evaluar.mjs`), the candidates' A1–A2 band (`app/hr-crisis/candidatos.mjs`), and the A1 listening in full (`app/escucha-3d/content/hr/a1.json`).
  - «La casa» (ID 260): A1 in full (`app/la-casa-del-reality/levels/a1.mjs`). For the A1 listening (`app/escucha-3d/content/reality/a1.json`) I read all 54 open questions and their model answers in full, plus the dialogue and choice lines that a grep for past markers found.
  - «Último crucero» (ID 261): A1 in full (`app/ultimo-crucero/levels/a1.mjs`). For the A1 listening (`app/escucha-3d/content/crucero/a1.json`) I read all open questions and models, plus the targeted lines.
  - Extra capacity, **partial reads only**: «Objetos perdidos» (ID 264) and «Lluvia de estrellas» (ID 263). For both I read the header, every `talk` prompt (by script), and the lines a grep for past or conditional forms found, in `levels/a1.mjs` and `escucha-3d/content/<game>/a1.json`. I did not read either level in full.
- Standards:
  - BOARD-DECISION-001 §3.1 N1: G3 = `npm run test:language`; G6 = level honesty, meaning the catalogue `levels` lists only levels that pass. The brief calls G3 "CEFR level fit". I report CEFR-fit findings under G6, as the 11-20 audit did.
  - CLAUDE.md §7–8.
  - Scope reference: `app/autoestudio/curriculum/objectives/a1.ts`.
- Labels: **V** = VERIFIED (verbatim quote + path:line, or command output). **H** = HYPOTHESIS.
- Severity:
  - **H**: would justify removing a level or adding noindex.
  - **M**: affects level honesty, or gives a wrong meaning in model input or production. Fix it in the next content pass.
  - **L**: polish.
  - **No finding in this sample is H-severity.** I recommend no noindex and no level removal.

## Level taxonomy used (V)

- `a1.ts` has 44 `"gram"` objectives (V, `grep -c '"gram"'`). None of them is a past tense or the conditional.
- The only time-reference tools at A1 are:
  - adverbs «hoy, primero, después» (a1.ts:123);
  - «ir a + infinitivo» (a1.ts:169);
  - «querer, poder, tener que + infinitivo» (a1.ts:170).
- Above A1:

| Structure | Repo level | Source |
|---|---|---|
| Pretérito perfecto | A2 | a2.ts:9 |
| Indefinido regular / irregular («fui, hice, tuve…») | A2 | a2.ts:19, a2.ts:20 |
| Imperfecto | A2 | a2.ts:29 |
| Condicional simple | B1 | b1.ts:83 |
| Imperfecto de subjuntivo | B2 | b2.ts:9 |

- «Me gustaría» is in no A1 objective either. I treat it as a tolerated fixed chunk, rate it L, and leave it out of the counts below.
- The headers of the levels I sampled define A1 as present-tense:
  - app/la-casa-del-reality/levels/a1.mjs:1 «present tense, «ir a» + infinitive, «tener que», «hay», gustar, simple commands».
  - app/ultimo-crucero/levels/a1.mjs:1 «short sentences in the present, ir a, gustar, tener que».
  - app/objetos-perdidos/levels/a1.mjs:1–3 «present tense, ir a, tener que, gustar, hay/está, … only in fixed formulas («se me perdió», «anoche»)».
  - app/lluvia-de-estrellas/levels/a1.mjs:1 «short sentences in the present, ir a, tener que, gustar; past only in fixed formulas».
  - HR Crisis has no level header. Its default profile is A1 (app/hr-crisis/config.mjs:43 `nivel: 'A1'`).

## 0. G3: `npm run test:language`

- `node_modules` was absent, so I ran `npm ci --ignore-scripts` first. The checkout is not shallow (`git rev-parse --is-shallow-repository` → `false`), so no base-commit fetch was needed this time (V).
- Result: **exit 0** (V):
  - `# tests 43` / `# pass 43` / `# fail 0`
  - `Neutral Spanish guard: 0 unresolved findings across 2891 source files.`
  - `ENGLISH COPY: UNCHANGED (10882 strings in 126 files; base 43e4b3eb1dc76031481d2406a62b9210f0dd97e2)`
- `git status --short` was empty after the run (V).
- G3 is repo-wide, so it passes for all five worlds. It does not test level fit. Every finding below passes G3.

## 0.1 Machine counts (V, scratch scripts; heuristic counts, hand-checked)

Two counts per file:
- **Open/talk items above A1**: questions or model answers that need a past tense or the conditional. I excluded «gustaría» and removed false positives by hand («alegría», «tecnología», «fría», «triste», «mediodía», «batería»).
- **Past-form tokens**: `pastAtA1()` from scripts/check-boda.mjs:74–78 (the La boda guard of 11-20), run over every line of the file.

| World | A1 file | Open/talk items above A1 | Past-form tokens |
|---|---|---|---|
| HR Crisis | escucha-3d/content/hr/a1.json | 0 / 18 open | 0 |
| La casa | levels/a1.mjs | 1 / 90 talk | 15 |
| La casa | escucha-3d/content/reality/a1.json | **18 / 54 open** | 31 |
| Último crucero | levels/a1.mjs | 0 / 90 talk | 6 (on 2 lines) |
| Último crucero | escucha-3d/content/crucero/a1.json | 1 / 54 open | 1 |
| Objetos perdidos | levels/a1.mjs | 1 / 90 talk | 29 |
| Objetos perdidos | escucha-3d/content/perdidos/a1.json | 13 / 54 open | **92** |
| Lluvia de estrellas | levels/a1.mjs | **20 / 90 talk** | 22 |
| Lluvia de estrellas | escucha-3d/content/estrellas/a1.json | 9 / 54 open | 36 |
| *(reference)* El tren, La boda | levels/a1.mjs | 0 / 90, 0 / 90 | 2, 0 |

- The 11-20 audit read only `levels/a1.mjs`. **The A1 listening files (`escucha-3d/content/*/a1.json`) are where the "leaked past" variant is densest (V).** They were not in the 11-20 sample.
- `pastAtA1` does not count «-é» first-person preterites (hablé, firmé), the imperfect in -aba/-ía (tenía, quería), or «fui, dio, vi, puse» (V, regex at check-boda.mjs:74). The token counts are therefore lower bounds.

## 1. «HR Crisis»: A1 in full

Files read: app/hr-crisis/misiones/m1-m2.mjs:10–16, 50, 60, 70–76, 110–124, 194–200, 234–241; m3-m4.mjs:7–20, 89–95, 129–135, 169–176, 214–220, 254–260; m5-m6.mjs:8–14, 48–55, 93–99, 133–146, 213–220, 258–264; evaluar.mjs:14–23, 51, 135–160; candidatos.mjs:9–24; config.mjs:1–50; ayuda.mjs:70–105; escucha-3d/content/hr/a1.json (all, 6 items).

- **Fits A1 (V):**
  - Self-introduction: «Hola, me llamo… / Soy de {pais}. / Trabajo en {area}. Hoy es mi primer día.» (m1-m2.mjs:13).
  - Numbers and dates: «El salario no es 13 euros. Es 1.300 euros.», «Febrero no tiene 31 días.» (m3-m4.mjs:10).
  - Sequencing with «primero, después, al final» (m3-m4.mjs:172), matching a1.ts:123.
  - Plans with «ir a» (m3-m4.mjs:217).
  - The A1 listening is present-only throughout (0 past tokens) and is personal: «¿Necesitas silencio para trabajar o estudiar?» (hr/a1.json:199).
- **HR1. Scored A1 production requires the indefinido (A2). M (V). This is the most serious finding in the sample.**
  - m5-m6.mjs:10, prompt «Cuenta a Olga tres cosas que pasaron esta semana. Usa el pasado.».
  - m5-m6.mjs:11, hints «El lunes hice dos entrevistas.», «El martes hablé con Iván.», «Ayer arreglé la nómina de Jimena.». «Hice» is an irregular indefinido (a2.ts:20).
  - m5-m6.mjs:12: `need: ['pasado']`.
  - The same requirement appears in two more A1 tasks:
    - m5-m6.mjs:144: `need: ['pasado', 'numero']`, model «El sistema pagó dos veces la nómina. Bruno escribió un mensaje falso.»;
    - m5-m6.mjs:262: `need: ['anuncio', 'pasado', 'futuro']`.
  - The rubric enforces it. A `need` key that is missing blocks the verdict «bien» (evaluar.mjs:155–157). I ran `evaluate()` from evaluar.mjs read-only on a correct present-tense A1 answer:
    - m5-informe: «Esta semana hay dos candidatos nuevos. Lucía es la nueva asistente. Iván no toca la trompeta en la oficina. La nómina de Jimena está bien.» → `otra`, missing `pasado`.
    - m6-crisis, with a present-tense answer → `casi`, missing `pasado`.
    - m6-mensaje, with a present-tense answer → `casi`, missing `pasado`.
    - The m5 model answer → `bien`.
  - So an A1 learner who stays in A1 scope is marked wrong or incomplete in 3 of 19 A1 tasks. This is level dishonesty in the assessment itself, not only in the input. It sits in the world's entry level and default profile (config.mjs:43).
  - Why M and not H: the other 16 A1 tasks fit, and the defect is local to three task blocks in one file. Removing A1 is not justified.
- **HR2. Present tense forced onto past meaning in the candidates' A1–A2 band, and inconsistent with the other candidate. L/M (V).**
  - candidatos.mjs:10 Bruno: «Estudio un curso de marketing en internet. Dos semanas.» (meaning: he did a two-week course; the B band says «Hice un curso online»).
  - candidatos.mjs:9: «Trabajo en muchas empresas. Cinco empresas en tres años.» (meaning: he has worked at five).
  - Meanwhile candidatos.mjs:24 Lucía: «Estudié Psicología.» uses a real indefinido in the same band.
  - Both patterns from 11-20 (forced present and leaked past) sit side by side in one data table.
- **HR3. Past forms in A1 hints, i.e. student production. L (V).** m1-m2.mjs:60 hint «¿Qué estudiaste?».
  - Receptive past at m1-m2.mjs:73 «¿Seguro? Pidió un coche…» and m1-m2.mjs:235 «¡Carmen escondió el cable del microondas!» is acceptable as context.
- **HR4. Listening: present for a past month. M (V).** hr/a1.json:477 «Vendemos poco. Este mes tenemos treinta clientes. En septiembre tenemos cincuenta.» (meaning: we had fifty in September). This is the past-adverb + present pattern in model dialogue.
- **HR5. Listening: ungrammatical correct answer. M (V).**
  - hr/a1.json:632 «¿Qué quiere Álvaro al final?». The correct option (`"answer": 2`, :638) is :636 «Que Carmen va con él».
  - «Querer que» requires the subjunctive («que Carmen vaya con él»). The indicative is an error, not a simplification, and it is the answer students are taught to pick.
  - H: «Que Carmen salga con él» has the same problem. A level-safe option is «Salir con Carmen».
- **Verdicts «HR Crisis» A1:** G3 **PASS** (repo-wide). G6 **PASS WITH NOTES**. Keep A1 in `levels`. HR1 is the repair candidate (§6).

## 2. «La casa»: A1 in full (+ A1 listening, open items in full)

Files read: app/la-casa-del-reality/levels/a1.mjs:1–418 (all); escucha-3d/content/reality/a1.json, all 54 `open` q/model pairs (:92–:2005) and the grep-targeted lines :33, :63, :148, :378, :412, :1488–1522, :1620, :1869.

- **Fits A1 (V):**
  - Present-tense dialogue: «Si votamos juntos, nadie nos puede nominar. Es matemática.» (a1.mjs:55).
  - «Ir a»: «Mañana voy a cocinar para catorce personas.» (a1.mjs:79).
  - «Tener que»: «A las once y media tengo que dar el beso.» (a1.mjs:169).
  - 89 of 90 talk prompts are present and personal, e.g. «¿Qué ingrediente no falta nunca en tu cocina?» (a1.mjs:92).
  - The closing scene comes back to the confessional (a1.mjs:395–417).
  - Unlike El tren and La boda, this level does **not** force the present onto past events. It uses real past forms in narration and in other characters' lines (see C3).
- **C1. A1 listening: one third of the open-question models are above A1. M (V).** 18 of 54 items.
  - Conditional (B1), 9 items:
    - :92 «¿Qué frase dirías al entrar en un programa de televisión?» / «Diría: …»;
    - :663 «¿Qué saludo mandarías…?»;
    - :885 «¿Qué harías por salir en la tele?» / «Cantaría en un concurso, pero no mentiría.»;
    - :1103 «harías» / «Contaría»;
    - :1218 «anunciarías»;
    - :1329 «votarías»;
    - :1551 «¿En qué gastarías un premio grande de la tele?» / «Pagaría mi casa y viajaría con mi madre.»;
    - :1658 «dejarías»;
    - :1888 «¿Qué harías para ver a una persona querida?».
  - Past tenses (A2), 9 items:
    - :96 model «Una vez saludé a una persona que no conocía.»;
    - :544 «¿Qué documento firmaste sin leer con atención?» / «Firmé el contrato…»;
    - :1111 «¿Qué prueba absurda viste…?» / «Vi a gente…»;
    - :1444, see below;
    - :1547 «¿Qué famoso de tu país desapareció de la tele?»;
    - :1666 «compartiste» / «Le enseñé…»;
    - :1880 model «…el hermano que nadie conocía.»;
    - :2000 «¿Qué programa de televisión querías ver siempre de pequeño o pequeña?» / «Quería ver…»;
    - :2004 «recibiste» / «Me llegó…».
  - **Worst single item:** :1445 model «Mi vecina me dijo que cocinara siempre para dos días.». This is an imperfect subjunctive (B2, b2.ts:9) in an A1 model answer.
  - **Tense mismatch:** :1547 asks in the indefinido and the model answers in the present («Un cantante de mi infancia ahora vende casas.», :1548). This is the reverse of the past-plot pattern.
- **C2. Production above A1 in the level file. M (V).**
  - a1.mjs:315 player option «Chelo, ¿tú eras feliz cuando ganaste?» (imperfecto + indefinido, spoken by the student).
  - a1.mjs:160 talk prompt «¿Qué trabajo dejarías por algo que te hace feliz?» (conditional, B1).
- **C3. Receptive past density above the header's "present tense". L/M (V).**
  - In narration and other characters' lines:
    - a1.mjs:9 «Los guionistas escribieron la frase esta tarde.»;
    - :38 «Esta mañana firmé mi divorcio.»;
    - :75 «Wendy encontró cuarenta latas»;
    - :98 «El primer día hablaba mucho y contaba chistes.»;
    - :101 «Leí mi contrato.»;
    - :147 «Antes grababa pingüinos»;
    - :282 «rompió una regla»;
    - :305 «Hace siete años ganó la primera temporada»;
    - :330 «Mi hermana me escribió.»;
    - :376–377 «Mi padre se fue hace cinco años.» / «Ayer, en la gala, me miró tres segundos. No me reconoció.»;
    - :401 «El director escribió hace una hora.»
  - The Spanish is natural, but the header promises present tense. In the listening, comprehension questions ask about the past: reality/a1.json:63 «¿Quién escribió la frase?», :1620 «¿Cómo supo Hugo lo de su papá?», :1869 «¿Por qué entró Lucía en el programa?».
  - H: A1 students can follow the level file from context. The listening questions test recognition of A2 forms.
- **C4. Minor. L (V):**
  - a1.mjs:45 «¿A qué cantante famoso invitas a cenar a tu casa?» and :229 «¿Qué regalo enorme quieres en una rifa del barrio?» use the present for a hypothetical. This is acceptable at A1.
  - a1.mjs:296 «enfadado o enfadada» and reality/a1.json:1997 «Hago una foto» are Peninsular drift, the same type as 11-20 T4/W3. The guard does not flag them.
- **Verdicts «La casa» A1:** G3 **PASS**. G6 **PASS WITH NOTES**. Keep A1 in `levels`. C1 is the densest listening finding in the sample.

## 3. «Último crucero»: A1 in full (+ A1 listening, open items in full)

Files read: app/ultimo-crucero/levels/a1.mjs:1–417 (all); escucha-3d/content/crucero/a1.json, all 54 `open` q/model pairs and lines :97, :455, :945–:986, :1024, :1036, :1340, :1537.

- **Fits A1 (V). This is the cleanest A1 in the sample.**
  - 0 of 90 talk prompts are above A1, e.g. «¿Qué comida tiras con frecuencia sin querer?» (a1.mjs:65).
  - The open items in the listening are present-tense, e.g. «¿Qué lugar de tu pasado quieres visitar otra vez?» / «Quiero visitar mi primera escuela.» (crucero/a1.json:1024–1025).
  - «Desde hace» is used correctly: «Don Teodoro trabaja aquí desde hace cuarenta y dos años.» (a1.mjs:29).
  - The closing scene, the last line of the logbook, is real production (a1.mjs:394–416).
- **U1. Present forced onto a past death, giving the wrong meaning in an emotional moment. M (V).**
  - a1.mjs:360, Marina about her compass: «Es de mi padre. Es pescador y un día no vuelve.».
  - The intended meaning is that he was a fisherman and one day did not come back. The present says he *is* a fisherman, and «un día no vuelve» reads as habitual or future.
  - This is the same defect type as La boda A1:383 («¿Cómo es?» about a dead father), which the board repaired on 11-20.
- **U2. Talk prompt with present for past, giving the wrong meaning for adult learners. M (V).** a1.mjs:229 «¿Quién te enseña algo importante cuando eres joven?» (needs «cuando eras joven», or a present reframe such as «¿Quién te enseña cosas importantes?»).
- **U3. Listening: past adverb + present, ungrammatical. M (V).**
  - crucero/a1.json:1537 open question «¿Qué cosas tienes ahora que no tienes hace cinco años?». «Hace cinco años» with «tienes» is wrong; it needs «tenías». This is exactly the pattern named in the brief.
  - The model «Ahora tengo un piso y un gato.» (:1538) avoids the past.
- **U4. Listening: forced present contradicts the level file. M (V).**
  - crucero/a1.json:945 context «Fermín cuenta a Julián cómo subió al barco.» is followed by the dialogue in the present:
    - :961 «Don Fermín, ¿cómo sube usted al barco sin billete?»;
    - :965 «Me meto en el carro, debajo de las sábanas.»;
    - :981 «Porque trabajo aquí veinte años. Cocino aquí.»
  - :981 means "I worked here twenty years". As written it says he works here now, and «trabajo aquí veinte años» without «desde hace» or «llevo» is ungrammatical. It also contradicts levels/a1.mjs:216 «Fui cocinero de este barco desde 1971 hasta 1990.».
- **U5. One production line with the indefinido. L/M (V).**
  - a1.mjs:16 player option «¿Cómo conoció a Paco?».
  - Receptive past in replies is acceptable as chunks:
    - :16 reply «Él era camarero y me trajo un cóctel»;
    - :200 «En 1971 puse los remaches del casco»;
    - :238 «Mi primer jefe me la dio»;
    - :338 «El año pasado tuve un infarto.»
- **U6. Minor. L (V).**
  - a1.mjs:44 «¿Cómo te despides de un lugar donde trabajas mucho tiempo?» (present for "have worked").
  - a1.mjs:285 «Que vuelvan ellos.» is a present-subjunctive chunk, receptive.
- **Verdicts «Último crucero» A1:** G3 **PASS**. G6 **PASS WITH NOTES**. Keep A1 in `levels`.

## 4. «Objetos perdidos»: A1, partial (header, all talk prompts, grep-targeted lines)

Files read: app/objetos-perdidos/levels/a1.mjs:1–3, talk arrays (script), and lines 8, 11, 18, 33, 57, 79, 102, 109, 156, 179, 184, 196–197, 204, 220–221, 243–250, 267, 272, 312, 412; escucha-3d/content/perdidos/a1.json, all open q/model pairs (script) and lines :29, :234, :439, :850, :877, :909, :945, :971, :989, :1151–1159, :1365, :1377, :1400, :1463.

- The plot is the morning after a festival, so the past is natural. The world chose real past tenses, not the forced present, and states this in its header as «only in fixed formulas» (a1.mjs:3).
- **P1. Past well beyond "fixed formulas", including in student lines. M (V).**
  - Player options:
    - a1.mjs:204 «Fidel, la dentadura no toca. Anoche tocó usted.»;
    - :249 «Canelo cuidó el autobús toda la noche. Ahora vuelve a casa.»;
    - :272 «Rubén lo perdió, pero es suyo.»;
    - :412 «Celestino me ayudó mucho.»;
    - :109 «Su abuelo era muy divertido.»
  - Talk prompt: :184 «¿Qué anillo o pulsera te regalaron?».
  - Dialogue: :197 «Anoche toqué mejor que nunca. Todo el mundo aplaudió. Luego vi lo que había dentro».
- **P2. A1 listening narrated and tested in the past. M (V).**
  - 92 past-form tokens on 84 lines, the most in the sample. Examples:
    - :850 «Pero anoche, en el desfile, mi tuba sonó perfecta. La gente aplaudía. El director me miraba sorprendido.» (reused as the gap text at :909).
  - Comprehension questions:
    - :877 «¿Qué pasó anoche en el desfile?»;
    - :971 «¿Dónde usó Nacho la canoa anoche?»;
    - :989 «¿Cuántos años tenían en 1998?»;
    - :1400 «¿Qué hizo Benja anoche?»
  - Open items: 13 of 54 need past production, e.g. :293 «¿Qué cosa irónica te pasó en el trabajo o en clase?» / «El profesor de puntualidad llegó tarde.», :1004 «¿Qué objeto compartiste con alguien de niño?».
  - H: commit `c6fe251f` («…past tenses and facts aligned») suggests this was a deliberate authoring choice, not drift.
- **Verdicts «Objetos perdidos» A1 (partial):** G3 **PASS**. G6 **PASS WITH NOTES**. Keep A1 in `levels`. The verdict is provisional because I did not read the level in full.

## 5. «Lluvia de estrellas»: A1, partial (header, all talk prompts, grep-targeted lines)

Files read: app/lluvia-de-estrellas/levels/a1.mjs:1, talk arrays (script), and lines 41–65, 87–112, 178–179, 200, 227, 233–248, 269, 293, 301–311, 335–337, 346, 356, 381, 404; escucha-3d/content/estrellas/a1.json, all open q/model pairs (script) and lines :1143, :1177, :1186.

- **S1. The talk prompts contradict the level's own header. M (V).**
  - The header says «past only in fixed formulas» (a1.mjs:1). 20 of 90 talk prompts need the past or the conditional.
  - Past (A2), 13 prompts:
    - :41 «¿Qué aparato de cocina compraste por un anuncio de televisión?»;
    - :65 «te enseñaron»;
    - :90 «¿Qué dibujo animado de cohetes o planetas veías en la tele?»;
    - :178 «tocaste»;
    - :200 «¿Qué canción de cuna te cantaban en tu familia?»;
    - :247 «¿Qué cosa importante hiciste a los diecisiete años?»;
    - :248 «te perdiste»;
    - :293 «hiciste»;
    - :311 «¿Qué trabajo difícil hacía alguien de tu familia?»;
    - :335 «¿Qué excursión tuya terminó con lluvia y fue divertida?»;
    - :337 «no fotografiaste»;
    - :356 «estudiaste»;
    - :381 «¿Qué domingo pasaste sin teléfono y fue un buen día?»
  - Conditional (B1), 7 prompts:
    - :87 «¿Qué pregunta le harías a un extraterrestre simpático?»;
    - :110 «dirías»;
    - :112 «elegirías»;
    - :179 «pondrías»;
    - :227 «explicarías»;
    - :269 «preguntarías»;
    - :404 «¿Qué personaje de esta noche invitarías a cenar a tu casa?»
  - This is the highest share of above-level talk prompts in any A1 audited so far (El tren 0/90, La boda 0/90 after repair, La casa 1/90, Crucero 0/90).
- **S2. A1 listening: open items and comprehension in the past. M (V).**
  - 9 of 54 open items, e.g. :203 «¿Qué compraste una vez y nunca usaste?» / «Compré una bicicleta y nunca la usé.», :433 «¿Qué dibujabas cuando tenías nueve años?».
  - Comprehension questions: :1177 «¿Cómo era el telescopio de Amalia en 1966?», :1186 «¿Qué le pasó a Amalia en 1966?», on top of :1143 «en 1966 encontré ese cometa con un telescopio de cartón. Tenía diecisiete años.».
- **Verdicts «Lluvia de estrellas» A1 (partial):** G3 **PASS**. G6 **PASS WITH NOTES**. Keep A1 in `levels`. The verdict is provisional.

### Aside, outside the sample (V, not rated)
- The script also found past-tense talk prompts in two A0 files, which are bilingual:
  - la-casa-del-reality/levels/a0.mjs:299 «¿Qué castigo recibías de pequeño o pequeña?»;
  - :319 «¿Qué ganaste en un juego de niño o niña?»;
  - ultimo-crucero/levels/a0.mjs:203 «¿Qué hacías a los ocho años los sábados?».
- I did not read A0.

## 6. Summary

| World | Read | G3 | G6 | Most serious finding |
|---|---|---|---|---|
| HR Crisis | A1 in full (19 tasks + listening) | PASS | PASS WITH NOTES | HR1: 3 A1 tasks *score* the indefinido as required (m5-m6.mjs:10–12, :144, :262; evaluator verdict `otra`/`casi` for correct A1 answers) |
| La casa | A1 in full + listening open items | PASS | PASS WITH NOTES | C1: 18/54 listening models above A1, incl. «cocinara» (reality/a1.json:1445) |
| Último crucero | A1 in full + listening open items | PASS | PASS WITH NOTES | U1: «Es pescador y un día no vuelve» about a lost father (a1.mjs:360); U3: «que no tienes hace cinco años» (crucero/a1.json:1537) |
| Objetos perdidos | partial | PASS | PASS WITH NOTES (provisional) | P2: A1 listening narrated and tested in the indefinido (92 tokens) |
| Lluvia de estrellas | partial | PASS | PASS WITH NOTES (provisional) | S1: 20/90 talk prompts past/conditional against its own header |

- **The cross-world pattern is confirmed and has two variants (V):**
  1. **Forced present:** past events told in the present, sometimes with a past adverb. Examples: Crucero a1.mjs:360, :229; crucero/a1.json:981, :1537; hr/a1.json:477. This continues El tren T1 and La boda B2.
  2. **Leaked past:** real indefinido, imperfecto or conditional in A1 production or tests. Examples: HR m5–m6, La casa listening, Perdidos, Estrellas.
  - The worlds created after 11-20 (Perdidos and Estrellas, added 11-23) lean to variant 2.
  - The listening files carry more of it than the level files.
- No noindex and no level removal is recommended. No finding is H.

### (a) Ranked candidate for the Friday 12-04 content repair

| Rank | Candidate | Severity | Why | Bounded? |
|---|---|---|---|---|
| **1** | **HR Crisis A1 HR1**: m5-informe, m6-crisis, m6-mensaje (app/hr-crisis/misiones/m5-m6.mjs:8–14, :133–146, :258–264) | M (highest) | The only finding where the system **grades** a correct A1 answer as wrong (V, `evaluate()` → `otra`/`casi`). It sits in the world's entry level and default profile | Yes. 1 file, 3 A1 blocks, about 12–15 strings: prompt, hints, model, `part`, and `pasado` moved from `need` to `extra` in three rubrics. Data only, no engine change |
| 2 | La casa A1 listening C1 (reality/a1.json, 18 q/model pairs) | M | Broadest A1 production leak, with a B2 form | No: 36 strings, over the ~25-string budget. Could be split (conditional set first) |
| 3 | Lluvia de estrellas A1 talk S1 (20 prompts) | M | Contradicts its own header | 20 strings, 1 file. Needs a full read first (partial sample) |
| 4 | **El tren A1 T1/T2** (carried from 11-20; still present at a1.mjs:154, :409, :493, V) | M (T1), L/M (T2) | Model dialogue only, nothing scored | Yes, about 8 lines, 1 file |
| 5 | Crucero U1–U4 | M | Same defect as the repaired La boda :383 | Yes, 4–5 strings, 2 files |

- **My recommendation:** HR1 outranks the carried «El tren» T1/T2. El tren gives learners wrong model input. HR1 gives the wrong *verdict* on correct A1 output, which is the more direct G6 failure.
- H, a pedagogical choice for the author on Friday. The A1 versions could report states in the present: «Esta semana hay dos candidatos nuevos. Lucía es la nueva asistente. La nómina de Jimena está bien.». They could keep «hice/hablé» as optional glossed chunks, scored as `extra` rather than `need`.
- Constraints for the repair (V):
  - tests/hr-crisis.test.mjs:22–39 requires all 19 tasks authored at every level, with C1 `min` > A1 `min`. Keep the A1 `min` values.
  - Each A1 model answer must still evaluate to `bien` under its rubric.
- Fallback if the board wants no rubric data touched: Crucero U1–U4 (5 strings). It repeats the La boda :383 repair type and pairs well with El tren T1.

### (b) Scoping note for an A1 lint (report only, no code; owner Sofia)

What a script can catch mechanically, in order of yield:

1. **Leaked past and conditional, by field role.**
   - Generalise `pastAtA1` (scripts/check-boda.mjs:74–78) to every A1 source:
     - `app/*/levels/a1.mjs`;
     - `app/escucha-3d/content/*/a1.json`;
     - the A1 blocks of HR-style task files.
   - **Error** in production fields: `talk`, `options[].say`, `open[].q`, `open[].model`, `hints`, `write.model`.
   - **Count or warn** in receptive fields (`line`, `dialogue`, `reply`, `end`, `lines[].text`, `choice[].q`), against a per-file budget.
   - Known regex gaps (V): «-é» preterites, the imperfect in -aba/-ía, «fui/dio/vi/puse», and the conditional in -ría.
   - It needs an allowlist: «gustaría», -ería nouns, «día», «fría», «triste», «tecnología», «alegría».
   - This would have caught HR1's hints and models, C1, C2, P1, P2, S1 and S2.
2. **Rubric contract.** In any A1 rubric, `need` must not contain `pasado`, `condicional` or `subjuntivo`. This is a trivial check and would have caught HR1 exactly.
3. **Forced present (the brief's pattern).**
   - Flag a sentence that has a past time marker but no past form from (1). Markers: «ayer, anoche, el año pasado, hace N (años|días…)», a month or year «en 19xx/20xx», «de niño/de pequeño», «cuando eras…».
   - Exclude «desde hace…» and «hace N … que no + presente», which are correct Spanish.
   - Route flags to human review, not to failure.
   - It would catch crucero/a1.json:1537, hr/a1.json:477 (with a month list) and El tren a1.mjs:494 «En 1968 es mi luna de miel».
   - H: it would **miss** about half of the forced-present cases, because they have no adverb: Crucero a1.mjs:360 «un día no vuelve», El tren :154 «¿Ve a su tía después de la cena?», La boda :383. Those need a human read.
4. **Question/answer tense mismatch.** In `open` items, flag a past form in `q` with none in `model`, or the reverse. This catches reality/a1.json:1547.
5. **Header contract.** If the level header says "present" or "past only in fixed formulas", fail when production fields carry more than a set number of past forms. This catches S1.

- Expected noise (V, from my scratch scripts): without the allowlist, about a third of raw conditional and imperfect hits were false positives. With it, every item counted in §0.1 was a true hit on hand review.

- Not done: I did not read A0 or A2–C2. I read Objetos perdidos and Lluvia de estrellas A1 only partially. I did not check the 3D renders (G5) or listen to audio. I made no edits to `app/` and committed nothing.
