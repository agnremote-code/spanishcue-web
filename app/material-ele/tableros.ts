import { MATERIAL_ELE_PATH } from "./data";

/**
 * Tableros para clase: board games of 30 squares a teacher prints or plays on a shared screen. Every board is a
 * race from SALIDA to META: a player rolls the die, does what the square asks and stays there only if the answer is
 * right. Grammar boards carry the answer of each square; conversation boards carry sentence starters instead.
 * The sentences and topics are original and written as statements: a board asks for a full sentence, not a question.
 */
export const TABLEROS_PATH = `${MATERIAL_ELE_PATH}/tableros`;
export const tablerosPublished = "2026-12-28";

export type TableroBand = "A1" | "A2" | "B1" | "B2";
export const TABLERO_BANDS: TableroBand[] = ["A1", "A2", "B1", "B2"];
export type TableroKind = "gramatica" | "conversacion";
export type TableroEffect = "again" | "back" | "forward" | "skip";

/** The four squares every board shares, by their number: they keep the game moving and ask for no sentence. */
export const CASILLAS_ESPECIALES: Record<number, { text: string; effect: TableroEffect }> = {
  7: { text: "Vuelve a tirar", effect: "again" },
  13: { text: "Retrocede dos casillas", effect: "back" },
  20: { text: "Avanza dos casillas", effect: "forward" },
  26: { text: "Un turno sin tirar", effect: "skip" },
};
export const TABLERO_CASILLAS = 30;
export const TABLERO_FRASES = TABLERO_CASILLAS - Object.keys(CASILLAS_ESPECIALES).length;

type TableroInput = {
  slug: string;
  band: TableroBand;
  /** What the page shows: «A1», «A1–A2». */
  level: string;
  kind: TableroKind;
  /** After «Tablero »: «del pretérito indefinido». */
  de: string;
  /** One line for tables and cards, without a final full stop. */
  practises: string;
  /** What a player does on a square, as the board says it. */
  task: string;
  /** The same in a few words, after «el jugador tira el dado, …». */
  does: string;
  /** For the description, after «26 frases para …» (grammar boards). */
  frases?: string;
  /** Seconds a player speaks (conversation boards). */
  seconds?: number;
  /** [frase o tema, solución]. Twenty-six, in the order of the board. */
  squares: [string, string?][];
  /** Typical slips to listen for: [lo que dice el alumno, forma correcta, por qué]. */
  errors?: [string, string, string][];
  /** Sentence starters a student may lean on (conversation boards). */
  support?: string[];
  /** One task for the minutes after the game. */
  after: string;
  /** Slug of the /material-ele page about the same content. */
  topic: string;
};

const inputs: TableroInput[] = [
  {
    slug: "presente-regular", band: "A1", level: "A1", kind: "gramatica", de: "del presente regular", topic: "presente-de-indicativo",
    practises: "Presente de verbos regulares en -ar, -er e -ir, con todas las personas",
    task: "Completa la frase de tu casilla con el verbo en presente y léela entera en voz alta.",
    does: "completa la frase con el verbo en presente", frases: "conjugar verbos regulares en presente",
    squares: [
      ["Yo ___ (hablar) español e inglés.", "hablo"], ["Tú ___ (vivir) cerca del centro.", "vives"], ["Ana ___ (trabajar) en un hospital.", "trabaja"],
      ["Nosotros ___ (comer) a las dos.", "comemos"], ["Mis padres ___ (viajar) mucho.", "viajan"], ["Yo ___ (leer) el periódico.", "leo"],
      ["Usted ___ (abrir) la tienda a las nueve.", "abre"], ["Vosotros ___ (cantar) muy bien.", "cantáis"], ["Luis y yo ___ (escribir) un correo.", "escribimos"],
      ["Los niños ___ (beber) leche.", "beben"], ["Tú ___ (comprar) fruta en el mercado.", "compras"], ["Mi hermana ___ (aprender) japonés.", "aprende"],
      ["Yo ___ (vivir) con dos amigos.", "vivo"], ["Nosotras ___ (bailar) los sábados.", "bailamos"], ["Ellas ___ (subir) en ascensor.", "suben"],
      ["Tú ___ (correr) por el parque.", "corres"], ["El tren ___ (llegar) a las ocho.", "llega"], ["Yo ___ (escuchar) música en el metro.", "escucho"],
      ["Ustedes ___ (recibir) muchas cartas.", "reciben"], ["Mi abuelo ___ (cocinar) los domingos.", "cocina"], ["Nosotros ___ (vender) libros usados.", "vendemos"],
      ["Tú ___ (desayunar) café con tostadas.", "desayunas"], ["Yo ___ (comprender) la pregunta.", "comprendo"], ["Marta ___ (escribir) con la mano izquierda.", "escribe"],
      ["Vosotros ___ (comer) muy tarde.", "coméis"], ["Mis vecinos ___ (hablar) cuatro idiomas.", "hablan"],
    ],
    errors: [
      ["Yo hable español", "Yo hablo español", "La forma de yo termina en -o en las tres conjugaciones"],
      ["Nosotros vivemos aquí", "Nosotros vivimos aquí", "Los verbos en -ir hacen -imos con nosotros, no -emos"],
      ["Ellos come tarde", "Ellos comen tarde", "La tercera persona del plural lleva -n final"],
    ],
    after: "Cada jugador elige tres casillas, cambia el sujeto de la frase y la dice de nuevo: «Ana trabaja en un hospital» pasa a ser «Nosotros trabajamos en un hospital».",
  },
  {
    slug: "presente-irregular", band: "A1", level: "A1–A2", kind: "gramatica", de: "del presente irregular", topic: "presente-irregular",
    practises: "Presente de verbos irregulares: cambios de vocal, primera persona en -go y verbos como ser, ir o saber",
    task: "Completa la frase de tu casilla con el verbo en presente y léela entera en voz alta.",
    does: "completa la frase con el verbo irregular en presente", frases: "conjugar verbos irregulares en presente",
    squares: [
      ["Yo ___ (tener) dos hermanos.", "tengo"], ["Tú ___ (querer) un café.", "quieres"], ["Ella ___ (poder) venir mañana.", "puede"],
      ["Nosotros ___ (ir) al cine.", "vamos"], ["Yo ___ (hacer) deporte.", "hago"], ["Ellos ___ (dormir) ocho horas.", "duermen"],
      ["Yo ___ (salir) de casa a las siete.", "salgo"], ["Tú ___ (pedir) la cuenta.", "pides"], ["Usted ___ (venir) en autobús.", "viene"],
      ["Yo ___ (poner) la mesa.", "pongo"], ["Mi madre ___ (decir) la verdad.", "dice"], ["Nosotros ___ (ser) de Chile.", "somos"],
      ["Yo ___ (conocer) a tu hermano.", "conozco"], ["Ellas ___ (jugar) al tenis.", "juegan"], ["Tú ___ (volver) a casa tarde.", "vuelves"],
      ["Yo ___ (saber) nadar.", "sé"], ["El concierto ___ (empezar) a las diez.", "empieza"], ["Yo ___ (dar) clases de piano.", "doy"],
      ["Ustedes ___ (preferir) el té.", "prefieren"], ["Yo ___ (traer) el postre.", "traigo"], ["Tú ___ (entender) la película.", "entiendes"],
      ["Yo ___ (oír) un ruido.", "oigo"], ["Vosotros ___ (tener) razón.", "tenéis"], ["El niño ___ (repetir) la palabra.", "repite"],
      ["Yo ___ (estar) en casa.", "estoy"], ["Ellos ___ (ir) a la playa en agosto.", "van"],
    ],
    errors: [
      ["Yo sabo nadar", "Yo sé nadar", "Saber, dar, estar, ir y ser tienen una forma propia con yo"],
      ["Nosotros puedemos ir", "Nosotros podemos ir", "El cambio de vocal no afecta a nosotros ni a vosotros"],
      ["Yo pono la mesa", "Yo pongo la mesa", "Poner, salir, traer, hacer y tener llevan una g solo con yo"],
    ],
    after: "Cada jugador busca en el tablero dos verbos que cambian la vocal y dos que cambian solo con yo, y escribe una frase verdadera sobre su vida con cada uno.",
  },
  {
    slug: "ser-y-estar", band: "A1", level: "A1–A2", kind: "gramatica", de: "de ser y estar", topic: "ser-y-estar",
    practises: "Elegir entre ser y estar: identidad, origen, hora, eventos, estados y lugar",
    task: "Completa la frase de tu casilla con ser o estar en la forma correcta y léela entera en voz alta.",
    does: "completa la frase con ser o estar", frases: "elegir entre ser y estar",
    squares: [
      ["Mi hermano ___ médico.", "es"], ["Hoy (yo) ___ muy cansada.", "estoy"], ["La sopa ___ fría.", "está"],
      ["Nosotros ___ de Colombia.", "somos"], ["El banco ___ al lado del parque.", "está"], ["La fiesta ___ en casa de Marta.", "es"],
      ["Tus llaves ___ en la mesa.", "están"], ["Hoy ___ martes.", "es"], ["Mis padres ___ de vacaciones.", "están"],
      ["Esta mesa ___ de madera.", "es"], ["Tú ___ muy simpático.", "eres"], ["El niño ___ enfermo.", "está"],
      ["___ las tres y media.", "Son"], ["La ventana ___ abierta.", "está"], ["Ellas ___ profesoras.", "son"],
      ["Yo ___ contento con el resultado.", "estoy"], ["Madrid ___ la capital de España.", "es"], ["___ lloviendo mucho.", "Está"],
      ["El examen ___ el jueves.", "es"], ["Vosotros ___ en clase.", "estáis"], ["Este libro ___ de Pablo.", "es"],
      ["Ya ___ de noche.", "es"], ["Los plátanos ___ maduros.", "están"], ["Yo ___ estudiante de español.", "soy"],
      ["La reunión ___ a las diez.", "es"], ["Nosotros ___ listos para salir.", "estamos"],
    ],
    errors: [
      ["Soy cansado", "Estoy cansado", "Un estado del momento va con estar"],
      ["La fiesta está en mi casa", "La fiesta es en mi casa", "El lugar o la hora de un evento se dice con ser"],
      ["Mi madre está médica", "Mi madre es médica", "La profesión va con ser"],
    ],
    after: "Cada jugador elige dos casillas con ser y dos con estar y explica en una palabra por qué: profesión, origen, hora, evento, estado o lugar.",
  },
  {
    slug: "verbos-reflexivos", band: "A1", level: "A1–A2", kind: "gramatica", de: "de verbos reflexivos", topic: "verbos-reflexivos",
    practises: "Verbos reflexivos de la rutina diaria en presente, con su pronombre",
    task: "Completa la frase de tu casilla con el verbo reflexivo en presente y léela entera en voz alta.",
    does: "completa la frase con el verbo reflexivo en presente", frases: "conjugar verbos reflexivos de la rutina",
    squares: [
      ["Yo ___ (levantarse) a las siete.", "me levanto"], ["Tú ___ (ducharse) por la mañana.", "te duchas"], ["Ella ___ (llamarse) Carmen.", "se llama"],
      ["Nosotros ___ (acostarse) tarde.", "nos acostamos"], ["Ellos ___ (despertarse) con el sol.", "se despiertan"], ["Yo ___ (lavarse) las manos.", "me lavo"],
      ["Mi padre ___ (afeitarse) cada día.", "se afeita"], ["Tú ___ (vestirse) muy rápido.", "te vistes"], ["Los niños ___ (dormirse) en el coche.", "se duermen"],
      ["Yo ___ (ponerse) el abrigo.", "me pongo"], ["Usted ___ (sentarse) aquí.", "se sienta"], ["Nosotras ___ (maquillarse) poco.", "nos maquillamos"],
      ["Yo ___ (irse) a las cinco.", "me voy"], ["Tú ___ (peinarse) antes de salir.", "te peinas"], ["Mi hermana ___ (quedarse) en casa.", "se queda"],
      ["Ellas ___ (cepillarse) los dientes.", "se cepillan"], ["Yo ___ (sentirse) bien hoy.", "me siento"], ["Vosotros ___ (levantarse) temprano.", "os levantáis"],
      ["Él ___ (quitarse) los zapatos.", "se quita"], ["Nosotros ___ (divertirse) mucho.", "nos divertimos"], ["Tú ___ (acordarse) de mi nombre.", "te acuerdas"],
      ["Yo ___ (bañarse) en el mar.", "me baño"], ["Ustedes ___ (prepararse) para el examen.", "se preparan"], ["El niño ___ (despertarse) de noche.", "se despierta"],
      ["Yo ___ (secarse) el pelo.", "me seco"], ["Mis abuelos ___ (acostarse) a las diez.", "se acuestan"],
    ],
    errors: [
      ["Yo levanto a las siete", "Yo me levanto a las siete", "Sin el pronombre, levantar pide un objeto: levanto la mano"],
      ["Me lavo mis manos", "Me lavo las manos", "Con las partes del cuerpo se usa el artículo, no el posesivo"],
      ["Nosotros se acostamos tarde", "Nosotros nos acostamos tarde", "Cada persona tiene su pronombre: me, te, se, nos, os, se"],
    ],
    after: "Cada jugador ordena cinco verbos del tablero según su mañana y la cuenta de corrido: «Me despierto a las…, me levanto…, me ducho…».",
  },
  {
    slug: "gustar", band: "A1", level: "A1–A2", kind: "gramatica", de: "del verbo gustar", topic: "gustar",
    practises: "Gustar y verbos como encantar, doler o interesar, con el pronombre y la concordancia",
    task: "Completa la frase de tu casilla con el pronombre y el verbo (me gusta, le gustan…) y léela entera en voz alta.",
    does: "completa la frase con el pronombre y el verbo", frases: "practicar gustar, encantar, doler e interesar",
    squares: [
      ["A mí ___ (gustar) el chocolate.", "me gusta"], ["A ti ___ (gustar) los gatos.", "te gustan"], ["A Laura ___ (gustar) bailar.", "le gusta"],
      ["A nosotros ___ (gustar) las películas de miedo.", "nos gustan"], ["A mis padres ___ (gustar) viajar.", "les gusta"], ["A mí no ___ (gustar) el frío.", "me gusta"],
      ["A usted ___ (gustar) las flores.", "le gustan"], ["A ti ___ (gustar) cocinar y leer.", "te gusta"], ["A los niños ___ (gustar) los helados.", "les gustan"],
      ["A mí ___ (encantar) esta canción.", "me encanta"], ["A Pedro ___ (doler) la cabeza.", "le duele"], ["A nosotras ___ (interesar) la historia.", "nos interesa"],
      ["A ti ___ (encantar) los perros.", "te encantan"], ["A mí ___ (doler) los pies.", "me duelen"], ["A ellos no ___ (gustar) el pescado.", "les gusta"],
      ["A vosotros ___ (gustar) la playa.", "os gusta"], ["A mi hermano ___ (gustar) los coches antiguos.", "le gustan"], ["A mí ___ (gustar) mucho tu casa.", "me gusta"],
      ["A ustedes ___ (interesar) los museos.", "les interesan"], ["A ti no ___ (gustar) madrugar.", "te gusta"], ["A Ana y a mí ___ (gustar) el cine español.", "nos gusta"],
      ["A mis amigos ___ (encantar) las fiestas.", "les encantan"], ["A mí ___ (molestar) el ruido.", "me molesta"], ["A ella ___ (parecer) caro el piso.", "le parece"],
      ["A nosotros ___ (faltar) dos sillas.", "nos faltan"], ["A ti ___ (quedar) bien esa camisa.", "te queda"],
    ],
    errors: [
      ["Yo gusto el chocolate", "Me gusta el chocolate", "Lo que gusta es el sujeto; la persona va en el pronombre"],
      ["Me gusta los gatos", "Me gustan los gatos", "El verbo concuerda con lo que gusta: los gatos, plural"],
      ["A Laura gusta bailar", "A Laura le gusta bailar", "El pronombre es obligatorio aunque se nombre a la persona"],
    ],
    after: "Cada jugador dice tres cosas que le gustan y una que no, y un compañero las repite en tercera persona: «A Marc le gustan los perros».",
  },
  {
    slug: "preterito-perfecto", band: "A2", level: "A2", kind: "gramatica", de: "del pretérito perfecto", topic: "preterito-perfecto",
    practises: "Pretérito perfecto con participios regulares e irregulares y marcadores como hoy, ya o nunca",
    task: "Completa la frase de tu casilla con el verbo en pretérito perfecto y léela entera en voz alta.",
    does: "completa la frase con el verbo en pretérito perfecto", frases: "practicar haber y los participios irregulares",
    squares: [
      ["Hoy (yo) ___ (desayunar) fruta.", "he desayunado"], ["Tú ya ___ (ver) esa película.", "has visto"], ["Ella ___ (escribir) tres correos.", "ha escrito"],
      ["Nosotros nunca ___ (estar) en Perú.", "hemos estado"], ["Ellos ___ (volver) esta mañana.", "han vuelto"], ["Esta semana (yo) ___ (trabajar) mucho.", "he trabajado"],
      ["Usted ___ (abrir) la ventana.", "ha abierto"], ["Tú ___ (hacer) los deberes.", "has hecho"], ["Mi madre ___ (decir) que sí.", "ha dicho"],
      ["Hoy (nosotros) ___ (comer) paella.", "hemos comido"], ["Los niños ___ (romper) un vaso.", "han roto"], ["Yo ___ (poner) la lavadora.", "he puesto"],
      ["Vosotros ___ (llegar) tarde.", "habéis llegado"], ["Este año ella ___ (viajar) dos veces.", "ha viajado"], ["Yo todavía no ___ (terminar).", "he terminado"],
      ["Tú ___ (leer) el mensaje.", "has leído"], ["Ellas ___ (ir) al médico.", "han ido"], ["Nosotros ___ (descubrir) un bar nuevo.", "hemos descubierto"],
      ["El tren ___ (salir) hace un minuto.", "ha salido"], ["Yo ___ (perder) las llaves.", "he perdido"], ["Ustedes ___ (tener) suerte.", "han tenido"],
      ["Tú ___ (levantarse) muy pronto.", "te has levantado"], ["El gato ___ (dormir) todo el día.", "ha dormido"], ["Yo ___ (ser) muy feliz aquí.", "he sido"],
      ["Ellos ___ (resolver) el problema.", "han resuelto"], ["Nosotras ___ (quedarse) en casa.", "nos hemos quedado"],
    ],
    errors: [
      ["He escribido un correo", "He escrito un correo", "Escribir, ver, hacer, decir, poner, volver, abrir y romper tienen participio irregular"],
      ["Ha ya llegado", "Ya ha llegado", "Nada se coloca entre haber y el participio"],
      ["Hemos comida paella", "Hemos comido paella", "El participio con haber no cambia de género ni de número"],
    ],
    after: "Cada jugador dice tres cosas que ha hecho hoy y una que todavía no ha hecho, con los participios del tablero.",
  },
  {
    slug: "preterito-indefinido", band: "A2", level: "A2", kind: "gramatica", de: "del pretérito indefinido", topic: "preterito-indefinido",
    practises: "Pretérito indefinido de verbos regulares e irregulares con marcadores como ayer o el año pasado",
    task: "Completa la frase de tu casilla con el verbo en pretérito indefinido y léela entera en voz alta.",
    does: "completa la frase con el verbo en pretérito indefinido", frases: "conjugar regulares e irregulares en indefinido",
    squares: [
      ["Ayer (yo) ___ (comprar) pan.", "compré"], ["Tú ___ (comer) en casa.", "comiste"], ["Ella ___ (vivir) dos años en Lima.", "vivió"],
      ["Nosotros ___ (hablar) con el director.", "hablamos"], ["Ellos ___ (salir) a las diez.", "salieron"], ["El lunes (yo) ___ (ir) al dentista.", "fui"],
      ["Tú ___ (tener) un examen.", "tuviste"], ["Usted ___ (hacer) una pregunta.", "hizo"], ["Anoche (nosotros) ___ (ver) una serie.", "vimos"],
      ["Mis amigos ___ (estar) en la boda.", "estuvieron"], ["Yo ___ (llegar) tarde al trabajo.", "llegué"], ["Ella ___ (decir) la verdad.", "dijo"],
      ["Tú ___ (poder) terminar a tiempo.", "pudiste"], ["El año pasado (yo) ___ (viajar) a Cuba.", "viajé"], ["Ellas ___ (venir) en tren.", "vinieron"],
      ["Nosotros ___ (poner) la mesa.", "pusimos"], ["Mi hermano ___ (dormir) diez horas.", "durmió"], ["Yo ___ (empezar) el curso en mayo.", "empecé"],
      ["Tú ___ (dar) un paseo.", "diste"], ["Ellos ___ (pedir) una pizza.", "pidieron"], ["Yo ___ (buscar) las gafas.", "busqué"],
      ["Ana ___ (leer) el contrato.", "leyó"], ["Vosotros ___ (cenar) muy pronto.", "cenasteis"], ["Usted ___ (querer) hablar conmigo.", "quiso"],
      ["Nosotros ___ (saber) la noticia ayer.", "supimos"], ["El perro ___ (traer) la pelota.", "trajo"],
    ],
    errors: [
      ["Yo fue al dentista", "Yo fui al dentista", "Fui es la forma de yo; fue es la de él, ella y usted"],
      ["Ellos dijieron la verdad", "Ellos dijeron la verdad", "Decir y traer pierden la i: dijeron, trajeron"],
      ["Tú hablastes mucho", "Tú hablaste mucho", "La forma de tú no lleva -s final"],
    ],
    after: "Cada jugador cuenta su día de ayer con cinco verbos del tablero, en orden: «Ayer llegué…, después fui…».",
  },
  {
    slug: "preterito-imperfecto", band: "A2", level: "A2–B1", kind: "gramatica", de: "del pretérito imperfecto", topic: "preterito-imperfecto",
    practises: "Pretérito imperfecto para costumbres y descripciones del pasado, con ser, ir y ver",
    task: "Completa la frase de tu casilla con el verbo en pretérito imperfecto y léela entera en voz alta.",
    does: "completa la frase con el verbo en pretérito imperfecto", frases: "contar costumbres y describir el pasado",
    squares: [
      ["De niño, yo ___ (jugar) en la calle.", "jugaba"], ["Tú ___ (vivir) en un pueblo.", "vivías"], ["Mi abuela ___ (cocinar) muy bien.", "cocinaba"],
      ["Nosotros ___ (ir) a la playa en verano.", "íbamos"], ["Ellos ___ (tener) un perro.", "tenían"], ["Antes yo ___ (ser) muy tímido.", "era"],
      ["Tú ___ (leer) cómics.", "leías"], ["Ella ___ (ver) dibujos animados.", "veía"], ["Nosotros ___ (comer) en casa de mis tíos.", "comíamos"],
      ["En mi barrio ___ (haber) un cine.", "había"], ["Usted ___ (trabajar) de noche.", "trabajaba"], ["Yo ___ (dormir) con la luz encendida.", "dormía"],
      ["Mis padres ___ (salir) los viernes.", "salían"], ["Tú ___ (estar) siempre contento.", "estabas"], ["Nosotras ___ (ser) vecinas.", "éramos"],
      ["El profesor ___ (hablar) despacio.", "hablaba"], ["Yo ___ (querer) ser astronauta.", "quería"], ["Ellas ___ (ir) a clase en bici.", "iban"],
      ["Tú ___ (hacer) mucho deporte.", "hacías"], ["Mi hermano y yo ___ (ver) la tele juntos.", "veíamos"], ["Ustedes ___ (vivir) cerca del río.", "vivían"],
      ["Yo ___ (levantarse) a las seis.", "me levantaba"], ["La casa ___ (tener) un jardín grande.", "tenía"], ["Vosotros ___ (jugar) al fútbol.", "jugabais"],
      ["Yo ___ (saber) montar a caballo.", "sabía"], ["Los domingos (nosotros) ___ (pasear) por el centro.", "paseábamos"],
    ],
    errors: [
      ["Nosotros ibamos a la playa", "Nosotros íbamos a la playa", "La forma de nosotros lleva tilde: íbamos, éramos, veíamos, jugábamos"],
      ["Ella vía dibujos animados", "Ella veía dibujos animados", "Ver conserva la e: veía, veías, veíamos"],
      ["Cuando fui niño, jugaba en la calle", "Cuando era niño, jugaba en la calle", "Una etapa de la vida se describe en imperfecto"],
    ],
    after: "Cada jugador describe cómo era su vida con diez años en cuatro frases: dónde vivía, qué hacía, qué le gustaba y cómo era.",
  },
  {
    slug: "indefinido-e-imperfecto", band: "B1", level: "B1", kind: "gramatica", de: "de indefinido e imperfecto", topic: "indefinido-e-imperfecto",
    practises: "Elegir entre indefinido e imperfecto: acciones terminadas frente a descripciones y costumbres",
    task: "Completa la frase de tu casilla con el verbo en indefinido o en imperfecto y léela entera en voz alta.",
    does: "completa la frase eligiendo entre indefinido e imperfecto", frases: "elegir entre los dos pasados",
    squares: [
      ["Cuando (yo) ___ (ser) niño, tenía un gato.", "era"], ["Ayer ___ (llover) toda la tarde.", "llovió"], ["Mientras (yo) ___ (cocinar), sonó el teléfono.", "cocinaba"],
      ["De repente, la luz ___ (apagarse).", "se apagó"], ["Antes (nosotros) ___ (ir) al cine cada semana.", "íbamos"], ["El sábado (nosotros) ___ (ir) al teatro.", "fuimos"],
      ["___ (ser) las ocho cuando llegó Marta.", "Eran"], ["Ella ___ (estar) cansada y se acostó pronto.", "estaba"], ["En 2019 (yo) ___ (cambiar) de trabajo.", "cambié"],
      ["Mi abuelo siempre ___ (contar) historias.", "contaba"], ["___ (hacer) frío, así que nos quedamos en casa.", "Hacía"], ["Mientras ellos ___ (dormir), entró un ladrón.", "dormían"],
      ["Ayer Luis ___ (conocer) a tu hermana.", "conoció"], ["No fui a la fiesta porque ___ (tener) fiebre.", "tenía"], ["Tú ___ (llegar) cuando ya no había nadie.", "llegaste"],
      ["De joven, mi madre ___ (tocar) el piano.", "tocaba"], ["La semana pasada ellos ___ (estar) tres días en Roma.", "estuvieron"], ["El hotel ___ (tener) una piscina enorme.", "tenía"],
      ["(Yo) ___ (estar) viendo la tele cuando llamaste.", "Estaba"], ["Anoche (nosotros) ___ (cenar) en un restaurante peruano.", "cenamos"], ["Cuando (nosotros) ___ (salir) de casa, llovía.", "salimos"],
      ["Ella ___ (querer) llamarte, pero no tenía batería.", "quería"], ["Todos los veranos (nosotros) ___ (visitar) a mis tíos.", "visitábamos"], ["Ayer (tú) ___ (ver) a Carlos en el mercado.", "viste"],
      ["El niño ___ (llorar) porque tenía hambre.", "lloraba"], ["En ese momento ___ (empezar) a nevar.", "empezó"],
    ],
    errors: [
      ["Ayer hacía la compra y volví a casa", "Ayer hice la compra y volví a casa", "Una acción terminada que hace avanzar la historia va en indefinido"],
      ["Cuando llegué, llovió", "Cuando llegué, llovía", "Lo que ya estaba ocurriendo es el fondo de la escena: imperfecto"],
      ["De niño fui muy tímido", "De niño era muy tímido", "Una descripción sin principio ni final va en imperfecto"],
    ],
    after: "Por parejas, cada jugador elige una casilla y la alarga con otra frase en el otro pasado: «Ayer llovió toda la tarde y no teníamos paraguas».",
  },
  {
    slug: "futuro", band: "A2", level: "A2–B1", kind: "gramatica", de: "del futuro simple", topic: "futuro",
    practises: "Futuro simple de verbos regulares y de los irregulares más frecuentes",
    task: "Completa la frase de tu casilla con el verbo en futuro simple y léela entera en voz alta.",
    does: "completa la frase con el verbo en futuro simple", frases: "conjugar verbos regulares e irregulares en futuro",
    squares: [
      ["Mañana (yo) ___ (hablar) con ella.", "hablaré"], ["Tú ___ (tener) que esperar.", "tendrás"], ["El sábado ___ (hacer) sol.", "hará"],
      ["Nosotros ___ (ir) en tren.", "iremos"], ["Ellos ___ (traer) el postre.", "traerán"], ["Yo ___ (poder) ayudarte el lunes.", "podré"],
      ["Ella ___ (decir) que no.", "dirá"], ["Tú ___ (saber) la respuesta pronto.", "sabrás"], ["Usted ___ (recibir) un mensaje.", "recibirá"],
      ["Nosotros ___ (salir) a las seis.", "saldremos"], ["Los precios ___ (subir) en enero.", "subirán"], ["Yo ___ (poner) las velas en la tarta.", "pondré"],
      ["Mis padres ___ (querer) conocerte.", "querrán"], ["Tú ___ (ser) un gran médico.", "serás"], ["En 2050 ___ (haber) coches sin conductor.", "habrá"],
      ["Nosotras ___ (volver) el domingo.", "volveremos"], ["Yo ___ (estar) en casa toda la tarde.", "estaré"], ["El avión ___ (llegar) con retraso.", "llegará"],
      ["Ustedes ___ (ver) la diferencia.", "verán"], ["Tú ___ (comer) con nosotros.", "comerás"], ["Yo ___ (escribir) el informe mañana.", "escribiré"],
      ["El sofá no ___ (caber) en el ascensor.", "cabrá"], ["Vosotros ___ (aprender) rápido.", "aprenderéis"], ["Nosotros ___ (hacer) una fiesta.", "haremos"],
      ["Ellas ___ (vivir) en el campo.", "vivirán"], ["Tú ___ (venir) con nosotros.", "vendrás"],
    ],
    errors: [
      ["Yo teneré tiempo", "Yo tendré tiempo", "Tener, poner, salir y venir cambian la raíz: tendr-, pondr-, saldr-, vendr-"],
      ["Nosotros hablarémos mañana", "Nosotros hablaremos mañana", "La forma de nosotros es la única que no lleva tilde"],
      ["Él hacerá la cena", "Él hará la cena", "Hacer y decir acortan la raíz: har-, dir-"],
    ],
    after: "Cada jugador hace tres predicciones sobre el año que viene, una de ellas con un verbo irregular del tablero.",
  },
  {
    slug: "condicional", band: "B1", level: "B1", kind: "gramatica", de: "del condicional simple", topic: "condicional",
    practises: "Condicional simple para consejos, deseos, cortesía e hipótesis",
    task: "Completa la frase de tu casilla con el verbo en condicional simple y léela entera en voz alta.",
    does: "completa la frase con el verbo en condicional simple", frases: "dar consejos, pedir con cortesía e imaginar",
    squares: [
      ["Yo ___ (viajar) más, pero no tengo tiempo.", "viajaría"], ["Tú ___ (deber) descansar.", "deberías"], ["Me ___ (gustar) vivir cerca del mar.", "gustaría"],
      ["Nosotros ___ (comprar) esa casa.", "compraríamos"], ["Ellos ___ (venir) con mucho gusto.", "vendrían"], ["Yo, en tu lugar, ___ (hablar) con ella.", "hablaría"],
      ["Usted ___ (poder) llegar antes en metro.", "podría"], ["Tú ___ (tener) que estudiar más.", "tendrías"], ["Ella nunca ___ (decir) eso.", "diría"],
      ["Nosotros ___ (salir) antes.", "saldríamos"], ["Yo ___ (hacer) lo mismo.", "haría"], ["Con más dinero, ellos ___ (abrir) un bar.", "abrirían"],
      ["Yo ___ (querer) un café con leche.", "querría"], ["Tú ___ (ser) un buen profesor.", "serías"], ["Aquí ___ (haber) sitio para todos.", "habría"],
      ["Nosotras ___ (poner) la mesa fuera.", "pondríamos"], ["Yo que tú, ___ (ir) al médico.", "iría"], ["Ustedes ___ (saber) qué hacer.", "sabrían"],
      ["Ella ___ (vivir) en Buenos Aires.", "viviría"], ["Tú nunca ___ (comer) insectos.", "comerías"], ["Yo ___ (estar) más tranquilo en el campo.", "estaría"],
      ["Ellas ___ (preferir) ir en tren.", "preferirían"], ["Vosotros ___ (necesitar) un coche.", "necesitaríais"], ["Nosotros ___ (volver) a ese hotel.", "volveríamos"],
      ["Yo ___ (dar) la vuelta al mundo.", "daría"], ["Él ___ (valer) para ese trabajo.", "valdría"],
    ],
    errors: [
      ["Yo poderia ir", "Yo podría ir", "Las raíces irregulares son las del futuro: podr-, tendr-, har-, dir-"],
      ["Si tendría tiempo, iría", "Si tuviera tiempo, iría", "Después de si no va el condicional"],
      ["Me gustaria vivir aquí", "Me gustaría vivir aquí", "Todas las personas llevan tilde en la í"],
    ],
    after: "Cada jugador dice qué haría con un mes de vacaciones y da un consejo a un compañero con «yo que tú» o «deberías».",
  },
  {
    slug: "imperativo", band: "B1", level: "B1", kind: "gramatica", de: "del imperativo", topic: "imperativo",
    practises: "Imperativo afirmativo y negativo con tú, usted y ustedes, y con pronombres",
    task: "Completa la frase de tu casilla con el imperativo de la persona indicada y léela entera en voz alta.",
    does: "completa la frase con el imperativo", frases: "practicar el imperativo afirmativo y negativo",
    squares: [
      ["(tú, hablar) ___ más despacio, por favor.", "Habla"], ["(usted, pasar) ___, por favor.", "Pase"], ["(tú, no comer) ___ tan rápido.", "No comas"],
      ["(ustedes, abrir) ___ el libro.", "Abran"], ["(tú, hacer) ___ los deberes.", "Haz"], ["(tú, poner) ___ la mesa.", "Pon"],
      ["(usted, no fumar) ___ aquí.", "No fume"], ["(tú, venir) ___ a mi casa.", "Ven"], ["(tú, decir) ___ la verdad.", "Di"],
      ["(ustedes, escuchar) ___ con atención.", "Escuchen"], ["(tú, no ir) ___ por esa calle.", "No vayas"], ["(tú, salir) ___ de aquí.", "Sal"],
      ["(usted, tener) ___ cuidado.", "Tenga"], ["(tú, ser) ___ puntual.", "Sé"], ["(tú, no llegar) ___ tarde.", "No llegues"],
      ["(tú, levantarse) ___ ya.", "Levántate"], ["(usted, sentarse) ___ aquí.", "Siéntese"], ["(tú, no preocuparse) ___ por eso.", "No te preocupes"],
      ["(ustedes, esperar) ___ un momento.", "Esperen"], ["(tú, ir) ___ a la cama.", "Ve"], ["(tú, llamar + me) ___ esta tarde.", "Llámame"],
      ["(usted, no decir) ___ nada.", "No diga"], ["(tú, tener) ___ paciencia.", "Ten"], ["(ustedes, no hablar) ___ todos a la vez.", "No hablen"],
      ["(tú, no poner) ___ los pies en la silla.", "No pongas"], ["(usted, girar) ___ a la derecha.", "Gire"],
    ],
    errors: [
      ["No habla tan rápido", "No hables tan rápido", "El imperativo negativo usa las formas del subjuntivo"],
      ["Te levanta ya", "Levántate ya", "En afirmativo el pronombre va detrás del verbo y unido a él"],
      ["Hace los deberes", "Haz los deberes", "Hacer, poner, salir, tener, venir, decir, ir y ser tienen forma corta con tú"],
    ],
    after: "Cada jugador da tres instrucciones a un compañero para llegar a un lugar del barrio y una prohibición con «no».",
  },
  {
    slug: "presente-de-subjuntivo", band: "B1", level: "B1–B2", kind: "gramatica", de: "del presente de subjuntivo", topic: "presente-de-subjuntivo",
    practises: "Presente de subjuntivo después de deseos, emociones, dudas, para que, cuando y ojalá",
    task: "Completa la frase de tu casilla con el verbo en presente de subjuntivo y léela entera en voz alta.",
    does: "completa la frase con el verbo en presente de subjuntivo", frases: "usar el subjuntivo con deseos y dudas",
    squares: [
      ["Quiero que (tú) ___ (venir) a la fiesta.", "vengas"], ["Espero que usted ___ (tener) buen viaje.", "tenga"], ["Es importante que (nosotros) ___ (llegar) pronto.", "lleguemos"],
      ["No creo que ella ___ (estar) en casa.", "esté"], ["Ojalá ___ (hacer) sol mañana.", "haga"], ["Me alegro de que ellos ___ (poder) venir.", "puedan"],
      ["Te pido que ___ (hablar) más bajo.", "hables"], ["Cuando (yo) ___ (llegar) a casa, te llamo.", "llegue"], ["Es posible que ___ (llover) esta tarde.", "llueva"],
      ["Dudo que ellos ___ (saber) la respuesta.", "sepan"], ["Busco un piso que ___ (tener) terraza.", "tenga"], ["Me molesta que la gente ___ (gritar).", "grite"],
      ["Te llamo para que me ___ (decir) la hora.", "digas"], ["No pienso que ___ (ser) buena idea.", "sea"], ["Quiero que ustedes ___ (leer) este texto.", "lean"],
      ["Es mejor que (tú) ___ (ir) en metro.", "vayas"], ["Espero que (nosotros) ___ (verse) pronto.", "nos veamos"], ["Tal vez (yo) ___ (salir) más tarde.", "salga"],
      ["Me sorprende que (tú) no ___ (conocer) a Luis.", "conozcas"], ["Antes de que ___ (empezar) la clase, apaga el móvil.", "empiece"], ["Les recomiendo que ___ (probar) la tortilla.", "prueben"],
      ["No es verdad que él ___ (vivir) aquí.", "viva"], ["Ojalá ellas ___ (volver) pronto.", "vuelvan"], ["Es necesario que usted ___ (firmar) aquí.", "firme"],
      ["Aunque ___ (costar) mucho, lo compraré.", "cueste"], ["Quiero que (tú) me ___ (dar) tu opinión.", "des"],
    ],
    errors: [
      ["Quiero que vienes a la fiesta", "Quiero que vengas a la fiesta", "Querer que, con dos sujetos distintos, pide subjuntivo"],
      ["Espero que tienes suerte", "Espero que tengas suerte", "Un deseo sobre otra persona va en subjuntivo"],
      ["Cuando llegaré a casa, te llamo", "Cuando llegue a casa, te llamo", "Cuando, para hablar del futuro, va con presente de subjuntivo"],
    ],
    after: "Cada jugador termina tres frases sobre la clase: «Quiero que…», «Me molesta que…» y «Ojalá…».",
  },
  {
    slug: "por-y-para", band: "B1", level: "B1", kind: "gramatica", de: "de por y para", topic: "por-y-para",
    practises: "Elegir entre por y para: causa, finalidad, destinatario, lugar, plazo, precio y medio",
    task: "Completa la frase de tu casilla con por o para y léela entera en voz alta.",
    does: "completa la frase con por o para", frases: "elegir entre por y para",
    squares: [
      ["Este regalo es ___ ti.", "para"], ["Gracias ___ tu ayuda.", "por"], ["Salimos ___ Sevilla mañana.", "para"],
      ["Paseamos ___ el parque.", "por"], ["Estudio español ___ trabajar en México.", "para"], ["Lo compré ___ veinte euros.", "por"],
      ["El informe es ___ el lunes.", "para"], ["Te llamo ___ teléfono.", "por"], ["Brindamos ___ los novios.", "por"],
      ["Necesito gafas ___ leer.", "para"], ["Viajamos ___ toda Argentina.", "por"], ["___ mí, la película es aburrida.", "Para"],
      ["Cambié la falda ___ un pantalón.", "por"], ["Trabaja ___ una empresa alemana.", "para"], ["No salimos ___ la lluvia.", "por"],
      ["Voy ___ casa, que ya es tarde.", "para"], ["Pagué cien euros ___ el billete.", "por"], ["Vengo ___ la mañana.", "por"],
      ["___ ser tan joven, sabe mucho.", "Para"], ["Voy al gimnasio tres veces ___ semana.", "por"], ["Hay un mensaje ___ usted.", "para"],
      ["Lo hago ___ ti, porque te quiero.", "por"], ["El gato entró ___ la ventana.", "por"], ["___ llegar al centro, toma el metro.", "Para"],
      ["El libro fue escrito ___ Cervantes.", "por"], ["Tengo una cita ___ las cinco.", "para"],
    ],
    errors: [
      ["Gracias para tu ayuda", "Gracias por tu ayuda", "La causa o el motivo va con por"],
      ["Estudio español por trabajar en México", "Estudio español para trabajar en México", "La finalidad va con para"],
      ["El informe es por el lunes", "El informe es para el lunes", "Una fecha límite va con para"],
    ],
    after: "Cada jugador elige dos casillas con por y dos con para y dice qué expresa cada una: causa, lugar, precio, medio, finalidad, destinatario o plazo.",
  },
  {
    slug: "conversacion-a1", band: "A1", level: "A1", kind: "conversacion", de: "de conversación A1", topic: "a1", seconds: 20,
    practises: "Presentarse y hablar de la familia, la casa, la rutina, los gustos y la ciudad con frases cortas en presente",
    task: "Habla durante 20 segundos sobre el tema de tu casilla, con frases completas.",
    does: "habla 20 segundos sobre el tema de su casilla",
    squares: [
      ["Di tu nombre y tu apellido, letra por letra."], ["Di de dónde eres y dónde vives."], ["Tres cosas que hay en tu habitación."],
      ["Tu comida favorita."], ["Di a qué hora te levantas."], ["Describe a una persona de tu familia."],
      ["Tres cosas que haces los sábados."], ["Tu color favorito y dos cosas de ese color."], ["Di qué desayunas normalmente."],
      ["Dos cosas que te gustan y una que no."], ["Describe tu casa o tu piso."], ["Di qué tiempo hace hoy."],
      ["Tu profesión o lo que estudias."], ["Cuenta del 20 al 10 hacia atrás."], ["Tres cosas que llevas puestas hoy."],
      ["Di qué haces después de clase."], ["Tu ciudad en tres palabras."], ["Los días de la semana, empezando por hoy."],
      ["Un animal que te gusta y cómo es."], ["Di cómo vas al trabajo o a clase."], ["Dos cosas que sabes hacer bien."],
      ["Tu bebida favorita en verano y en invierno."], ["Di qué hay cerca de tu casa."], ["Presenta a un amigo: nombre, edad y ciudad."],
      ["Tres alimentos que compras cada semana."], ["Di qué haces el domingo por la mañana."],
    ],
    support: ["Me llamo… y soy de…", "Vivo en… con…", "En mi habitación hay…", "Me gusta… / No me gusta…", "Normalmente desayuno…", "Los sábados… y después…", "Mi hermano es alto y simpático.", "Voy en autobús / Voy a pie."],
    after: "Cada jugador elige la casilla que más le ha costado y la repite, esta vez sin mirar las frases de apoyo.",
  },
  {
    slug: "conversacion-a2", band: "A2", level: "A2", kind: "conversacion", de: "de conversación A2", topic: "a2", seconds: 30,
    practises: "Contar el fin de semana, viajes y recuerdos, describir personas y lugares, y hablar de planes",
    task: "Habla durante 30 segundos sobre el tema de tu casilla, sin parar.",
    does: "habla 30 segundos sobre el tema de su casilla",
    squares: [
      ["Cuenta qué hiciste el fin de semana pasado."], ["Describe tu barrio."], ["Habla de tu mejor amigo o amiga."],
      ["Cuenta tu último viaje."], ["Describe un día normal de trabajo o de estudio."], ["Habla de una comida que sabes preparar."],
      ["Cuenta qué hacías de niño en verano."], ["Compara tu ciudad con otra que conoces."], ["Habla de tus planes para el próximo fin de semana."],
      ["Describe la ropa que te pones para una fiesta."], ["Cuenta la última película o serie que has visto."], ["Habla de un regalo que te gustó mucho."],
      ["Explica cómo llegar de tu casa al supermercado."], ["Cuenta qué has hecho hoy antes de clase."], ["Habla de un deporte que practicas o que te gustaría practicar."],
      ["Describe a un vecino o una vecina."], ["Cuenta cómo celebras tu cumpleaños."], ["Habla de tu estación del año favorita."],
      ["Describe tu restaurante favorito."], ["Cuenta algo que te pasó la semana pasada."], ["Habla de una persona famosa de tu país."],
      ["Explica qué haces cuando estás enfermo."], ["Describe tu primer móvil o tu primer ordenador."], ["Habla de tus vacaciones ideales."],
      ["Cuenta qué vas a hacer esta noche."], ["Di tres cosas que has aprendido este mes."],
    ],
    support: ["El fin de semana pasado fui a…", "Cuando era pequeño…", "Primero…, después… y al final…", "Es más… que…", "Voy a… / Quiero…", "He estado en… / Nunca he…", "Lo que más me gustó fue…", "Sigues todo recto y giras a…"],
    after: "Cada jugador vuelve a una casilla del pasado y la cuenta otra vez añadiendo dos detalles: con quién estaba y qué tiempo hacía.",
  },
  {
    slug: "conversacion-b1", band: "B1", level: "B1", kind: "conversacion", de: "de conversación B1", topic: "b1", seconds: 45,
    practises: "Contar anécdotas, dar consejos y opiniones, hacer hipótesis y hablar del futuro",
    task: "Habla durante 45 segundos sobre el tema de tu casilla y da al menos una razón o un ejemplo.",
    does: "habla 45 segundos sobre el tema de su casilla",
    squares: [
      ["Cuenta una anécdota de un viaje que salió mal."], ["Habla de un consejo que te dieron y que te sirvió."], ["Explica qué harías con un año libre."],
      ["Describe cómo era tu escuela."], ["Habla de una costumbre de tu país que sorprende a los extranjeros."], ["Cuenta cómo conociste a un buen amigo."],
      ["Da tu opinión sobre trabajar desde casa."], ["Habla de algo que quieres aprender y por qué."], ["Explica cómo será tu ciudad dentro de veinte años."],
      ["Cuenta la última vez que te reíste mucho."], ["Recomienda un libro, una serie o un pódcast."], ["Habla de un trabajo que no harías nunca."],
      ["Describe un objeto que guardas desde hace años."], ["Cuenta un problema que tuviste y cómo lo resolviste."], ["Da tres consejos a alguien que visita tu ciudad."],
      ["Habla de las ventajas de vivir en un pueblo."], ["Explica una receta paso a paso."], ["Cuenta qué hacías con diez años un domingo cualquiera."],
      ["Habla de una decisión importante que tomaste."], ["Di qué te pone de buen humor y qué te molesta."], ["Describe a la persona más divertida que conoces."],
      ["Habla de cómo usas el móvil en un día normal."], ["Cuenta una noticia reciente que te llamó la atención."], ["Explica qué esperas del próximo año."],
      ["Habla de un lugar al que volverías mañana mismo."], ["Di qué le pedirías a un genio con tres deseos."],
    ],
    support: ["Una vez, cuando estaba en…", "Lo que pasó fue que…", "En mi opinión… porque…", "Yo que tú…", "Te recomiendo que…", "Creo que dentro de veinte años…", "Lo mejor de… es que…", "Me molesta que…"],
    after: "Cada jugador resume en dos frases lo más interesante que ha contado otro compañero durante la partida.",
  },
  {
    slug: "conversacion-b2", band: "B2", level: "B2", kind: "conversacion", de: "de conversación B2", topic: "b2", seconds: 60,
    practises: "Argumentar a favor y en contra, matizar opiniones y hacer hipótesis sobre el presente y el pasado",
    task: "Habla durante un minuto sobre el tema de tu casilla: da tu postura, dos argumentos y un ejemplo.",
    does: "habla 60 segundos sobre el tema de su casilla",
    squares: [
      ["Defiende esta idea: se aprende más viajando que estudiando."], ["Habla de un cambio que haría falta en tu ciudad."], ["Cuenta algo que harías de otra manera si volvieras a empezar."],
      ["Explica qué es para ti un buen jefe."], ["Da un argumento a favor y otro en contra de las redes sociales."], ["Habla de un invento que ha cambiado tu vida."],
      ["Describe un malentendido cultural que hayas vivido."], ["Explica por qué te gustaría, o no, ser famoso."], ["Habla de una tradición que debería desaparecer."],
      ["Cuenta qué habrías estudiado si no hubieras elegido tu profesión."], ["Convence a tus compañeros de que visiten tu país."], ["Habla del mejor y del peor profesor que has tenido."],
      ["Explica cómo sería tu semana laboral ideal."], ["Opina: los niños deberían tener móvil a los diez años."], ["Habla de un hábito que te costó cambiar."],
      ["Describe una noticia que te gustaría leer mañana."], ["Explica qué significa para ti tener éxito."], ["Habla de algo que antes te parecía importante y ya no."],
      ["Opina: las ciudades deberían cerrar el centro a los coches."], ["Cuenta una ocasión en que cambiaste de opinión."], ["Habla de lo que más te cuesta del español."],
      ["Explica qué harías si te tocara la lotería."], ["Defiende una comida de tu país ante alguien que no la conoce."], ["Habla de cómo será el trabajo dentro de treinta años."],
      ["Opina: es mejor alquilar una casa que comprarla."], ["Di qué consejo le darías a tu yo de quince años."],
    ],
    support: ["Desde mi punto de vista…", "Por un lado…, pero por otro…", "Si pudiera, …", "No estoy de acuerdo con que…", "Lo que más me cuesta es…", "Si hubiera…, habría…", "Es cierto que…, aunque…", "En definitiva, …"],
    after: "Por parejas, cada jugador elige una casilla de opinión y defiende durante un minuto la postura contraria a la que dio en la partida.",
  },
];

export type Casilla = { n: number; text: string; answer?: string; effect?: TableroEffect };
export type Tablero = TableroInput & {
  path: string; name: string; title: string; description: string; h1: string; answer: string;
  /** The name with its level, once: a conversation board already carries the level in its name. */
  label: string;
  /** How long a whole game lasts with three or four players. */
  minutes: string;
  /** The minutes the game gets in the class plan, where an alarm ends it. */
  planMinutes: number;
  faq: { question: string; answer: string }[];
};

/** The thirty squares of a board in order: its twenty-six sentences with the four shared squares in their places. */
export function tableroCasillas(board: Pick<TableroInput, "squares">): Casilla[] {
  const cells: Casilla[] = [];
  let next = 0;
  for (let n = 1; n <= TABLERO_CASILLAS; n++) {
    const special = CASILLAS_ESPECIALES[n];
    if (special) { cells.push({ n, ...special }); continue; }
    const [text, answer] = board.squares[next++];
    cells.push(answer ? { n, text, answer } : { n, text });
  }
  return cells;
}

/**
 * How long a whole game lasts with three or four players, how long with two, and the minutes it gets in the class
 * plan. An estimate, not a measurement: the winner needs about nine turns to cross thirty squares with one die, and a
 * turn takes some 25 seconds on a grammar board and the speaking time plus 15 seconds on a conversation board.
 */
function duration(input: TableroInput): { from: number; to: number; two: number; plan: number } {
  const seconds = input.kind === "conversacion" ? input.seconds ?? 20 : 0;
  if (seconds >= 60) return { from: 35, to: 45, two: 25, plan: 20 };
  if (seconds >= 45) return { from: 30, to: 35, two: 20, plan: 20 };
  if (seconds >= 30) return { from: 20, to: 30, two: 15, plan: 20 };
  return { from: 15, to: 20, two: 10, plan: 15 };
}

function build(input: TableroInput): Tablero {
  const grammar = input.kind === "gramatica";
  const name = `Tablero ${input.de}`;
  const path = `${TABLEROS_PATH}/${input.slug}`;
  // A conversation board already carries its level in the name.
  const level = name.endsWith(input.level) ? "" : ` (${input.level})`;
  const time = duration(input);
  return {
    ...input, path, name,
    label: `${name}${level}`,
    // Teachers search these as a game more often than as a board (Google autocomplete, 28/12: «juego subjuntivo»,
    // «juego para practicar ser y estar», «pretérito perfecto juego de mesa»), so the title carries both words.
    title: `${name}: juego en PDF para ELE${level}`,
    description: grammar
      ? `Juego de mesa ${input.de} en PDF o en pantalla: tablero de ${TABLERO_FRASES} frases para ${input.frases}, con soluciones. Nivel ${input.level}.`
      : `Juego de mesa ${input.de} en PDF o en pantalla: tablero de ${TABLERO_FRASES} temas para hablar ${input.seconds} segundos cada uno, con frases de apoyo y dado en la página.`,
    h1: `${name}: juego de mesa de ${TABLERO_CASILLAS} casillas para clase de ELE${level}`,
    answer: grammar
      ? `El ${name.toLowerCase()} es un juego de recorrido de ${TABLERO_CASILLAS} casillas (${input.level}): el jugador tira el dado, ${input.does} y avanza hacia la meta. Incluye soluciones.`
      : `El ${name.toLowerCase().replace(/ (a1|a2|b1|b2)$/, (level) => level.toUpperCase())} es un juego de recorrido de ${TABLERO_CASILLAS} casillas: el jugador tira el dado y ${input.does}. Incluye frases de apoyo y se puede imprimir.`,
    minutes: `${time.from} a ${time.to} minutos`,
    planMinutes: time.plan,
    faq: [
      {
        question: `¿Para qué nivel es el tablero ${input.de}?`,
        answer: `Está pensado para ${input.level}. Practica esto: ${input.practises.charAt(0).toLowerCase()}${input.practises.slice(1)}. Con un grupo de nivel más alto sirve como repaso de diez minutos al empezar la clase.`,
      },
      {
        question: "¿Cuántos minutos de clase ocupa este tablero?",
        answer: `Entre ${time.from} y ${time.to} minutos con tres o cuatro jugadores, y unos ${time.two} con dos. Si la clase es corta, se juega con límite de tiempo y gana quien esté más cerca de la meta cuando suena la alarma.`,
      },
      {
        question: "¿Cómo se juega al tablero en una clase online?",
        answer: `El profesor comparte la pantalla con esta página: el dado y las fichas están en el propio tablero. Cada alumno pide su tirada, la ficha avanza sola y la casilla aparece en grande, ${grammar ? "con la solución oculta hasta que responde" : `con un cronómetro de ${input.seconds} segundos`}.`,
      },
      {
        question: "¿Qué hago si no tengo un dado para el tablero?",
        answer: "Sirve el dado de la página, una moneda (cara avanza una casilla y cruz avanza dos) o seis papeles numerados dentro de una bolsa. Con la moneda la partida es más larga y cada alumno responde más casillas.",
      },
      grammar
        ? {
            question: `¿Dónde están las soluciones del tablero ${input.de}?`,
            answer: "Debajo del tablero, en la tabla de soluciones, casilla por casilla. Al imprimir salen en una hoja aparte, para que el profesor o un alumno haga de árbitro sin enseñar las respuestas al resto.",
          }
        : {
            question: "¿Cómo se corrige un tablero de conversación?",
            answer: "No se interrumpe a quien habla. El profesor anota dos o tres errores por turno y los escribe al final de la partida, sin decir de quién son, para que la clase los corrija entre todos.",
          },
    ],
  };
}

export const tableros: Tablero[] = inputs.map(build);
export const tableroBySlug = new Map(tableros.map((board) => [board.slug, board]));
/** The board that practises what a /material-ele page teaches, by that page's slug. */
export const tableroByTopic = new Map(tableros.map((board) => [board.topic, board]));
export const tablerosDeGramatica = tableros.filter((board) => board.kind === "gramatica");
export const tablerosDeConversacion = tableros.filter((board) => board.kind === "conversacion");
export const tablerosForBand = (band: TableroBand) => tableros.filter((board) => board.band === band);

/** The rules every board shares, in the order of a turn. */
export const reglasTablero: [string, string][] = [
  ["Fichas en la salida", "Cada jugador o pareja elige una ficha y la pone en SALIDA. Empieza quien saque el número más alto."],
  ["Tirar y avanzar", "El jugador tira el dado y avanza tantas casillas como indica."],
  ["Hacer lo que pide la casilla", "Lee la casilla en voz alta y responde con una frase completa. Los demás escuchan: son el jurado."],
  ["Acertar o volver", "Si la respuesta es correcta, la ficha se queda. Si no lo es, vuelve a la casilla de la que salió y se dice la forma correcta. En los tableros de conversación se queda quien habla el tiempo completo."],
  ["Casillas especiales", "Cuatro casillas no piden nada: vuelve a tirar (7), retrocede dos casillas (13), avanza dos casillas (20) y un turno sin tirar (26). Quien retrocede o avanza hace lo que pide la casilla en la que cae."],
  ["Llegar a la meta", "Gana quien llega primero a META. No hace falta sacar el número exacto."],
];

/** Ways of playing the same board with other groups, times and aims. */
export const variantesTablero: { name: string; forWhom: string; how: string }[] = [
  { name: "Por parejas", forWhom: "Grupos de seis o más", how: "Cada ficha es de una pareja: uno tira y el otro responde, y en el turno siguiente cambian los papeles. Hablan todos y nadie espera más de un minuto." },
  { name: "Contra reloj", forWhom: "Clases de 45 minutos", how: "Se pone una alarma de diez minutos. Cuando suena, gana quien esté más cerca de la meta. La partida cabe entera en el calentamiento o en el cierre de la clase." },
  { name: "Con moneda", forWhom: "Repaso a fondo", how: "En lugar del dado se lanza una moneda: cara avanza una casilla y cruz avanza dos. La ficha pasa por casi todas las casillas y cada alumno responde el doble." },
  { name: "Profesor contra alumno", forWhom: "Clases individuales", how: "Juegan el profesor y el alumno. En su turno, el profesor responde con un error a propósito una de cada dos veces y el alumno tiene que encontrarlo para hacerlo retroceder." },
  { name: "Frase larga", forWhom: "Grupos rápidos", how: "Además de responder, el jugador añade una segunda frase con porque, pero o cuando. Si no puede, la ficha retrocede una casilla." },
  { name: "Tablero en silencio", forWhom: "Deberes o trabajo individual", how: "Cada alumno recorre el tablero por escrito, casilla por casilla, y después comprueba con las soluciones. En la clase siguiente se juega la partida oral." },
];

/** What to use instead of a die. */
export const sinDado: [string, string][] = [
  ["El dado de la página", "Cada tablero tiene un botón que tira el dado y mueve la ficha. Es lo más rápido con la pantalla compartida."],
  ["Una moneda", "Cara avanza una casilla y cruz avanza dos. La partida dura más y se responden más casillas."],
  ["Seis papeles numerados", "Se escriben del 1 al 6, se doblan y se sacan de una bolsa o de un estuche."],
  ["Los dedos", "Dos alumnos enseñan a la vez de uno a tres dedos cada uno: la suma es la tirada."],
];

export const tableroHub = {
  path: TABLEROS_PATH,
  title: `Tableros ELE en PDF: ${tableros.length} juegos de gramática y conversación (A1–B2)`,
  description: `${tableros.length} tableros de ELE para imprimir en PDF o jugar en pantalla: presente, pasados, subjuntivo, ser y estar, por y para y conversación de A1 a B2, con soluciones.`,
  h1: `Tableros para clase de ELE: ${tableros.length} juegos de gramática y conversación para imprimir`,
  answer: `Un tablero de ELE es un juego de recorrido de ${TABLERO_CASILLAS} casillas: cada alumno tira el dado y dice una frase en español para quedarse en su casilla. Aquí hay ${tableros.length}, de A1 a B2.`,
  faq: [
    {
      question: "¿Qué es un tablero de ELE?",
      answer: `Es un juego de mesa de recorrido adaptado a la clase de español: ${TABLERO_CASILLAS} casillas numeradas de la salida a la meta, y en cada una una frase que completar o un tema del que hablar. Solo se queda en la casilla quien responde bien.`,
    },
    {
      question: "¿Los tableros se pueden imprimir en PDF?",
      answer: "Sí. Cada tablero tiene un botón para imprimirlo o guardarlo en PDF en tamaño A4: el tablero ocupa la primera hoja, y las reglas y las soluciones salen en hojas aparte.",
    },
    {
      question: "¿Qué tablero elijo para cada nivel?",
      answer: "En A1, presente regular, presente irregular, ser y estar, reflexivos y gustar. En A2, pretérito perfecto, indefinido, imperfecto y futuro. En B1, los dos pasados, condicional, imperativo, subjuntivo y por y para. Hay un tablero de conversación para cada nivel de A1 a B2.",
    },
    {
      question: "¿Cuántos alumnos pueden jugar con un tablero?",
      answer: "De dos a cuatro fichas por tablero. Con una clase grande se hacen grupos de tres o cuatro, cada uno con su copia, o se juega por parejas. En una clase individual juegan el profesor y el alumno.",
    },
    {
      question: "¿Estos tableros son como el juego de la oca?",
      answer: "Son juegos de recorrido, como la oca: se tira el dado y se avanza por casillas numeradas hasta la meta. La diferencia está en las casillas, que piden una frase en español, y en que solo avanza quien la dice bien.",
    },
  ],
};
