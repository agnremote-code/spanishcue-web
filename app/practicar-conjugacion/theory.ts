/**
 * «Ver teoría» in the Entrenador de verbos: when each tense is used and how it is formed, in
 * Spanish (it is grammar content). The table of the verb itself, vos included, comes from
 * theoryRows() in drill.ts.
 */
import type { TenseKey } from "../conjugacion/engine";

export type TenseTheory = { use: string; form: string; endings?: string[]; vos: string };

const TU = "Vos usa la misma forma que tú.";
const COMPOUND = (aux: string) => `${aux} + participio (-ado / -ido): hablado, comido, vivido. Irregulares frecuentes: hecho, dicho, visto, puesto, vuelto, escrito, abierto, roto, muerto.`;

export const THEORY: Record<Exclude<TenseKey, "subjImperfectoSe">, TenseTheory> = {
  presente: {
    use: "Lo que pasa ahora, lo habitual y lo que es verdad siempre. También para el futuro cercano: «Mañana trabajo».",
    form: "Raíz + terminación. Muchos verbos cambian la raíz (pienso, puedo, pido) o la primera persona (tengo, hago, conozco).",
    endings: ["-ar: o, as, a, amos, áis, an", "-er: o, es, e, emos, éis, en", "-ir: o, es, e, imos, ís, en"],
    vos: "Vos lleva el acento en la terminación y no cambia la raíz: hablás, tenés, podés, venís, pedís. Ser: vos sos.",
  },
  indefinido: {
    use: "Acciones terminadas en un momento concreto del pasado: «Ayer cené con Ana», «En 2019 viajé a Perú».",
    form: "Raíz + terminación. Los irregulares fuertes cambian la raíz y no llevan tilde: tuve, hice, dije, estuve, pude.",
    endings: ["-ar: é, aste, ó, amos, asteis, aron", "-er / -ir: í, iste, ió, imos, isteis, ieron"],
    vos: "Vos usa la forma de tú: hablaste, tuviste. («Hablastes» es coloquial; no es la forma estándar.)",
  },
  imperfecto: {
    use: "Describir el pasado y contar hábitos: «Cuando era chico, jugaba en la calle».",
    form: "Raíz + terminación. Solo tres irregulares: ser (era), ir (iba), ver (veía).",
    endings: ["-ar: aba, abas, aba, ábamos, abais, aban", "-er / -ir: ía, ías, ía, íamos, íais, ían"],
    vos: TU,
  },
  futuro: {
    use: "Planes y predicciones («El año que viene viviré en Madrid») y suposiciones del presente («Serán las ocho»).",
    form: "Infinitivo entero + terminación, igual para -ar, -er e -ir. Raíces irregulares: tendr-, har-, dir-, podr-, saldr-, vendr-, pondr-, querr-, sabr-.",
    endings: ["é, ás, á, emos, éis, án"],
    vos: TU,
  },
  condicional: {
    use: "Hipótesis, deseos y pedidos amables: «Me gustaría viajar», «¿Podrías ayudarme?».",
    form: "Infinitivo entero + terminación. Las mismas raíces irregulares que el futuro: tendría, haría, diría.",
    endings: ["ía, ías, ía, íamos, íais, ían"],
    vos: TU,
  },
  perfecto: {
    use: "Pasado conectado con el presente: «Hoy he trabajado mucho», «¿Has estado en México?». En gran parte de América se prefiere el indefinido.",
    form: COMPOUND("Haber en presente (he, has, ha, hemos, habéis, han)"),
    vos: "Vos usa la forma de tú: has hablado.",
  },
  pluscuamperfecto: {
    use: "Algo anterior a otro momento del pasado: «Cuando llegué, la película ya había empezado».",
    form: COMPOUND("Haber en imperfecto (había, habías, había, habíamos, habíais, habían)"),
    vos: TU,
  },
  futuroPerfecto: {
    use: "Algo terminado antes de un momento futuro, o una suposición sobre el pasado: «A las diez ya habré salido», «Habrá perdido el tren».",
    form: COMPOUND("Haber en futuro (habré, habrás, habrá, habremos, habréis, habrán)"),
    vos: TU,
  },
  condicionalPerfecto: {
    use: "Lo que habría pasado en otra situación: «Con más tiempo, habría ido».",
    form: COMPOUND("Haber en condicional (habría, habrías, habría, habríamos, habríais, habrían)"),
    vos: TU,
  },
  subjPresente: {
    use: "Deseos, dudas, emociones y consejos sobre otra persona: «Quiero que vengas», «Ojalá llueva».",
    form: "Se parte del yo del presente sin -o y se cambia la vocal: -ar → e, -er / -ir → a (tengo → tenga, hago → haga). Irregulares: sea, vaya, esté, haya, sepa, dé.",
    endings: ["-ar: e, es, e, emos, éis, en", "-er / -ir: a, as, a, amos, áis, an"],
    vos: "La forma normativa es la de tú (que vengas). En el habla rioplatense también se oye «que vengás».",
  },
  subjImperfecto: {
    use: "Hipótesis y deseos en pasado: «Si tuviera tiempo, viajaría», «Me pidió que lo llamara».",
    form: "Se parte del ellos del indefinido sin -ron (tuvieron → tuvie-) y se añade la terminación. También vale -se: tuviese.",
    endings: ["ra, ras, ra, ramos, rais, ran (nosotros con tilde: tuviéramos)"],
    vos: TU,
  },
  subjPerfecto: {
    use: "Como el pretérito perfecto, pero donde hace falta subjuntivo: «Espero que hayas descansado».",
    form: COMPOUND("Haber en presente de subjuntivo (haya, hayas, haya, hayamos, hayáis, hayan)"),
    vos: TU,
  },
  subjPluscuamperfecto: {
    use: "Hipótesis sobre el pasado: «Si hubiera estudiado, habría aprobado».",
    form: COMPOUND("Haber en imperfecto de subjuntivo (hubiera, hubieras, hubiera, hubiéramos, hubierais, hubieran)"),
    vos: TU,
  },
  imperativo: {
    use: "Órdenes, instrucciones y consejos directos: «Abre la ventana», «Pasen, por favor».",
    form: "Tú: igual que él en presente (habla, come). Usted, nosotros y ustedes: formas del presente de subjuntivo (hable, hablemos, hablen). Vosotros: infinitivo con -d (hablad). Irregulares de tú: ten, haz, di, pon, sal, ven, ve, sé.",
    vos: "Vos: el infinitivo sin -r y con tilde: hablá, comé, viví, tené, decí. Ir: andá.",
  },
  imperativoNegativo: {
    use: "Prohibiciones y consejos en negativo: «No toques eso», «No se preocupen».",
    form: "No + presente de subjuntivo en todas las personas: no hables, no hable, no hablemos, no habléis, no hablen.",
    vos: "La forma normativa es la de tú (no hables). En el Río de la Plata también se oye «no hablés».",
  },
};
