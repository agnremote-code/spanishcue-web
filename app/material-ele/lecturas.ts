import type { QuizItem } from "../mini-apps/ChoiceQuiz";
import { MATERIAL_ELE_PATH } from "./data";

/**
 * Comprensión lectora por nivel (2026-12-22). Google's autocomplete for teacher searches is full of «comprensión
 * lectora a1/a2/b1/b2 español pdf», «textos a1 español con preguntas» and «lecturas ... con respuestas», and the site
 * had nothing in Spanish for them, while its closest sibling (comprensión auditiva por nivel) is the family with the
 * best yield per page in Search Console. Twenty original texts, four per level from A1 to C1, written for adult
 * learners. One URL per level owns the intent; the hub lists them and the PDF booklet is built from this same file
 * (scripts/descargas/build-lecturas.mjs), so the page, the PDF and their figures never disagree.
 *
 * Rules of the texts: A1 is present tense only; every question is answered by the text itself and its `why` quotes
 * the line that proves it; people, shops and companies are invented and no figure is presented as a real statistic.
 */
export const LECTURA_PATH = `${MATERIAL_ELE_PATH}/comprension-lectora`;
/** Production day of the family (UTC), for the visible date line, the WebPage schema, the sitemap and the feed. */
export const lecturasPublished = "2026-12-22";

export type LecturaLevel = "A1" | "A2" | "B1" | "B2" | "C1";
export type VerdaderoFalso = { text: string; answer: boolean; why: string };
export type Lectura = {
  /** Anchor of the text on its level page. */
  slug: string;
  level: LecturaLevel;
  title: string;
  /** Kind of text, as a teacher names it: correo, anuncio, artículo de opinión… */
  kind: string;
  /** Grammar and vocabulary the text practises. */
  practises: string;
  paragraphs: string[];
  /** Five sentences to complete with one of three options (the shape ChoiceQuiz takes). */
  questions: QuizItem[];
  trueFalse: VerdaderoFalso[];
  /** Word or expression of the text and a plain definition in Spanish. */
  glossary: [string, string][];
  talk: string[];
  write: string;
};

const q = (before: string, after: string, options: string[], answer: number, why: string): QuizItem => ({ before, after, options, answer, why });
const vf = (text: string, answer: boolean, why: string): VerdaderoFalso => ({ text, answer, why });

export const lecturas: Lectura[] = [
  /* ------------------------------------------------------------------ A1 */
  {
    slug: "me-llamo-karim",
    level: "A1",
    title: "Me llamo Karim",
    kind: "Perfil en una web de intercambio de idiomas",
    practises: "ser, tener, vivir y gustar en presente; nacionalidades, profesiones, familia y días de la semana",
    paragraphs: [
      "¡Hola! Me llamo Karim y tengo treinta y cuatro años. Soy de Marruecos, pero vivo en Valencia con mi mujer y nuestra hija. Mi mujer se llama Inés y es española. Nuestra hija tiene dos años.",
      "Soy cocinero y trabajo en un restaurante del centro. Trabajo de martes a sábado. Los domingos y los lunes no trabajo.",
      "Hablo árabe y francés, y estudio español en una escuela de idiomas. Tengo clase los lunes y los miércoles por la mañana. Me gusta mucho el fútbol y también me gusta cocinar para mis amigos.",
      "Busco una persona para practicar español. Yo puedo ayudar con el francés. ¿Tomamos un café?",
    ],
    questions: [
      q("Karim vive en ", ".", ["Marruecos", "Valencia", "Francia"], 1, "Dice: «Soy de Marruecos, pero vivo en Valencia»."),
      q("La hija de Karim tiene ", " años.", ["dos", "cuatro", "treinta y cuatro"], 0, "«Nuestra hija tiene dos años». Treinta y cuatro es la edad de Karim."),
      q("Karim trabaja en ", ".", ["una escuela de idiomas", "un restaurante", "un café"], 1, "«Soy cocinero y trabajo en un restaurante del centro». En la escuela estudia español."),
      q("Karim no trabaja ", ".", ["los sábados", "los martes", "los lunes"], 2, "«Los domingos y los lunes no trabajo»."),
      q("Karim busca una persona para ", ".", ["practicar español", "cocinar", "jugar al fútbol"], 0, "«Busco una persona para practicar español»."),
    ],
    trueFalse: [
      vf("Inés es de Marruecos.", false, "Inés es española. Karim es de Marruecos."),
      vf("Karim habla francés.", true, "«Hablo árabe y francés»."),
      vf("Karim tiene clase de español por la tarde.", false, "Tiene clase los lunes y los miércoles por la mañana."),
      vf("A Karim le gusta cocinar para sus amigos.", true, "«También me gusta cocinar para mis amigos»."),
    ],
    glossary: [
      ["cocinero, cocinera", "persona que prepara la comida en un restaurante"],
      ["mi mujer", "mi esposa"],
      ["del centro", "de la zona central de la ciudad"],
      ["escuela de idiomas", "lugar donde se estudian lenguas"],
      ["buscar", "querer encontrar algo o a alguien"],
      ["ayudar", "hacer algo bueno por otra persona"],
    ],
    talk: ["¿De dónde eres y dónde vives?", "¿Qué idiomas hablas y qué idiomas estudias?", "¿Qué te gusta hacer con tus amigos?"],
    write: "Escribe tu perfil para una web de intercambio de idiomas (50–60 palabras): nombre, edad, país, trabajo, idiomas y gustos.",
  },
  {
    slug: "el-dia-de-mateo",
    level: "A1",
    title: "El día de Mateo",
    kind: "Texto sobre la rutina diaria",
    practises: "presente de los verbos regulares y reflexivos, las horas y las partes del día",
    paragraphs: [
      "Mateo es enfermero y trabaja por la noche en un hospital de Bogotá. Por eso su día es un poco diferente.",
      "Mateo se levanta a las cuatro de la tarde. Se ducha, desayuna un café con pan y lee las noticias en el teléfono. A las seis va al gimnasio o pasea con su perro, Coco. A las ocho y media cena en casa con su novia, Paula.",
      "A las nueve y media sale de casa. Va al hospital en autobús: son veinte minutos. Empieza a trabajar a las diez de la noche y termina a las seis de la mañana.",
      "Después del trabajo, Mateo vuelve a casa, come algo y se acuesta a las ocho. «Mi mañana es la noche», dice siempre.",
    ],
    questions: [
      q("Mateo trabaja ", ".", ["por la mañana", "por la tarde", "por la noche"], 2, "«Trabaja por la noche en un hospital de Bogotá»."),
      q("Mateo se levanta a las ", ".", ["cuatro de la tarde", "seis de la mañana", "ocho de la mañana"], 0, "«Se levanta a las cuatro de la tarde». A las ocho de la mañana se acuesta."),
      q("Coco es ", " de Mateo.", ["el perro", "el hermano", "un compañero"], 0, "«Pasea con su perro, Coco»."),
      q("Mateo va al hospital ", ".", ["en coche", "a pie", "en autobús"], 2, "«Va al hospital en autobús: son veinte minutos»."),
      q("Mateo trabaja ", " horas cada noche.", ["seis", "ocho", "diez"], 1, "Empieza a las diez de la noche y termina a las seis de la mañana: son ocho horas."),
    ],
    trueFalse: [
      vf("Mateo desayuna por la tarde.", true, "Se levanta a las cuatro de la tarde y después desayuna."),
      vf("Mateo cena solo.", false, "Cena en casa con su novia, Paula."),
      vf("Mateo va al gimnasio todos los días.", false, "A las seis va al gimnasio o pasea con su perro: no va siempre."),
      vf("Mateo se acuesta por la mañana.", true, "Después del trabajo se acuesta a las ocho de la mañana."),
    ],
    glossary: [
      ["enfermero, enfermera", "persona que cuida a los enfermos en un hospital"],
      ["levantarse", "salir de la cama"],
      ["ducharse", "lavarse con agua en la ducha"],
      ["pasear", "caminar para descansar"],
      ["cenar", "comer por la noche"],
      ["acostarse", "ir a la cama para dormir"],
    ],
    talk: ["¿A qué hora te levantas y a qué hora te acuestas?", "¿Qué haces por la mañana? ¿Y por la noche?", "¿Conoces a personas que trabajan por la noche? ¿Qué hacen?"],
    write: "Escribe tu día normal en seis frases con horas: «Me levanto a las…».",
  },
  {
    slug: "se-alquila-habitacion",
    level: "A1",
    title: "Se alquila habitación",
    kind: "Anuncio de piso compartido",
    practises: "hay, está y tiene; la casa, los muebles y los números",
    paragraphs: [
      "SE ALQUILA HABITACIÓN EN PISO COMPARTIDO",
      "Zona: barrio de Triana, Sevilla. A diez minutos a pie del centro.",
      "El piso es grande y tiene mucha luz. Hay tres habitaciones, un salón, una cocina y dos baños. También hay una terraza pequeña con plantas. No hay ascensor: el piso está en la segunda planta.",
      "La habitación tiene una cama, un armario, una mesa y una silla. La ventana da a una calle tranquila.",
      "En el piso viven dos chicas: Carla, que es estudiante, y Noor, que trabaja en un hotel. Buscamos una persona ordenada y no fumadora.",
      "Precio: 350 euros al mes. El wifi está incluido; el agua y la luz, no.",
      "Contacto: escribe un mensaje a Carla. Responde por las tardes.",
    ],
    questions: [
      q("El piso está en ", ".", ["el centro de Sevilla", "el barrio de Triana", "un hotel"], 1, "«Zona: barrio de Triana, Sevilla». El centro está a diez minutos a pie."),
      q("En el piso hay ", " baños.", ["dos", "tres", "cuatro"], 0, "«Hay tres habitaciones, un salón, una cocina y dos baños»."),
      q("En la habitación no hay ", ".", ["una cama", "una mesa", "un sofá"], 2, "La habitación tiene una cama, un armario, una mesa y una silla."),
      q("Noor ", ".", ["es estudiante", "trabaja en un hotel", "busca piso"], 1, "«Noor, que trabaja en un hotel». La estudiante es Carla."),
      q("El precio incluye ", ".", ["el agua", "la luz", "el wifi"], 2, "«El wifi está incluido; el agua y la luz, no»."),
    ],
    trueFalse: [
      vf("El piso tiene ascensor.", false, "«No hay ascensor: el piso está en la segunda planta»."),
      vf("Las chicas buscan una persona que no fuma.", true, "Buscan «una persona ordenada y no fumadora»."),
      vf("Ahora viven tres personas en el piso.", false, "Viven dos chicas: Carla y Noor."),
      vf("La terraza es grande.", false, "Es «una terraza pequeña con plantas»."),
    ],
    glossary: [
      ["alquilar", "pagar dinero cada mes para vivir en una casa de otra persona"],
      ["piso compartido", "casa donde viven varias personas que no son familia"],
      ["planta", "cada nivel de un edificio"],
      ["armario", "mueble para guardar la ropa"],
      ["ordenado, ordenada", "que tiene sus cosas en su lugar"],
      ["incluido, incluida", "que está dentro del precio"],
    ],
    talk: ["¿Cómo es tu casa? ¿Cuántas habitaciones hay?", "¿Qué hay en tu habitación?", "¿Vives solo, con tu familia o con compañeros de piso?"],
    write: "Escribe un anuncio para alquilar una habitación de tu casa (40–50 palabras): zona, habitaciones, muebles y precio.",
  },
  {
    slug: "quedamos-el-sabado",
    level: "A1",
    title: "¿Quedamos el sábado?",
    kind: "Mensajes de chat entre dos amigos",
    practises: "invitar, aceptar y proponer una hora; lugares de la ciudad y días de la semana",
    paragraphs: [
      "Marta: ¡Hola, Diego! ¿Qué tal? ¿Tienes planes para el sábado?",
      "Diego: Hola, Marta. Por la mañana tengo clase de guitarra, pero por la tarde estoy libre. ¿Por qué?",
      "Marta: Hay un concierto gratis en el parque, al lado del lago. Empieza a las siete.",
      "Diego: ¡Qué bien! ¿Quién toca?",
      "Marta: Un grupo de música cubana. Son muy buenos.",
      "Diego: Perfecto. ¿Quedamos antes para tomar algo?",
      "Marta: Vale. ¿A las seis en la cafetería de la estación?",
      "Diego: Mejor a las seis y media. A las seis estoy con mi abuela.",
      "Marta: De acuerdo, a las seis y media. ¿Viene tu hermano?",
      "Diego: No puede. Los sábados trabaja en la tienda de mi tío.",
      "Marta: ¡Qué pena! Bueno, hasta el sábado.",
      "Diego: ¡Hasta el sábado!",
    ],
    questions: [
      q("El sábado por la mañana, Diego ", ".", ["está libre", "tiene clase de guitarra", "trabaja en una tienda"], 1, "«Por la mañana tengo clase de guitarra, pero por la tarde estoy libre»."),
      q("El concierto es en ", ".", ["la estación", "una cafetería", "el parque"], 2, "«Hay un concierto gratis en el parque, al lado del lago»."),
      q("El concierto empieza a las ", ".", ["seis", "seis y media", "siete"], 2, "«Empieza a las siete»."),
      q("Marta y Diego quedan a las ", ".", ["seis y media", "seis", "siete"], 0, "Marta propone las seis, pero Diego prefiere las seis y media y Marta dice «De acuerdo»."),
      q("El hermano de Diego no va al concierto porque ", ".", ["no le gusta la música cubana", "trabaja los sábados", "está con su abuela"], 1, "«Los sábados trabaja en la tienda de mi tío»."),
    ],
    trueFalse: [
      vf("El concierto cuesta dinero.", false, "Es «un concierto gratis»."),
      vf("Antes del concierto, Marta y Diego van a una cafetería.", true, "Quedan en la cafetería de la estación para tomar algo."),
      vf("El grupo toca música de Cuba.", true, "Es «un grupo de música cubana»."),
      vf("A las seis, Diego está con su tío.", false, "A las seis está con su abuela. En la tienda de su tío trabaja su hermano."),
    ],
    glossary: [
      ["quedar", "decidir con otra persona un lugar y una hora para verse"],
      ["estar libre", "no tener trabajo ni planes"],
      ["gratis", "que no cuesta dinero"],
      ["tocar", "hacer música con un instrumento"],
      ["tomar algo", "beber o comer algo en un bar o en una cafetería"],
      ["vale", "de acuerdo (se usa mucho en España)"],
    ],
    talk: ["¿Qué haces normalmente los sábados?", "¿Qué música te gusta? ¿Vas a conciertos?", "¿Dónde quedas con tus amigos en tu ciudad?"],
    write: "Escribe un chat de seis mensajes con un amigo para quedar el fin de semana: día, hora y lugar.",
  },
  /* ------------------------------------------------------------------ A2 */
  {
    slug: "un-fin-de-semana-en-granada",
    level: "A2",
    title: "Un fin de semana en Granada",
    kind: "Correo electrónico a una amiga",
    practises: "pretérito indefinido para contar un viaje, imperfecto para describir el tiempo y el ambiente",
    paragraphs: [
      "Asunto: ¡Ya estoy en casa!",
      "Hola, Julia:",
      "¿Qué tal todo? Yo estoy muy contenta porque el fin de semana pasado estuve en Granada con mi hermano Samuel.",
      "Llegamos el viernes por la noche en tren. El sábado nos levantamos temprano y visitamos la Alhambra. Compramos las entradas por internet un mes antes, porque siempre hay mucha gente. ¡Es un lugar precioso! Estuvimos allí cuatro horas y sacamos muchísimas fotos.",
      "Por la tarde paseamos por el Albaicín, un barrio antiguo con calles muy estrechas. Hacía frío, pero había sol. Por la noche cenamos en un bar pequeño: en Granada, con cada bebida te dan una tapa gratis.",
      "El domingo llovió toda la mañana, así que fuimos a un museo y después tomamos chocolate con churros. Volvimos a casa en el tren de las seis.",
      "Samuel quiere volver en primavera. ¿Vienes con nosotros?",
      "Un abrazo,",
      "Nuria",
    ],
    questions: [
      q("Nuria viajó a Granada con ", ".", ["su amiga Julia", "su hermano", "un grupo de turistas"], 1, "«Estuve en Granada con mi hermano Samuel». Julia es la persona que recibe el correo."),
      q("Compraron las entradas de la Alhambra ", ".", ["el sábado por la mañana", "en la puerta", "un mes antes"], 2, "«Compramos las entradas por internet un mes antes»."),
      q("El sábado por la tarde ", ".", ["hacía frío", "llovía", "hacía mucho calor"], 0, "«Hacía frío, pero había sol». La lluvia fue el domingo."),
      q("En los bares de Granada, la tapa ", ".", ["se paga aparte", "es gratis con la bebida", "se pide antes de la bebida"], 1, "«Con cada bebida te dan una tapa gratis»."),
      q("El domingo por la mañana fueron a un museo porque ", ".", ["llovía", "era gratis", "estaba cerca de la estación"], 0, "«El domingo llovió toda la mañana, así que fuimos a un museo»."),
    ],
    trueFalse: [
      vf("Nuria y Samuel llegaron a Granada en tren.", true, "«Llegamos el viernes por la noche en tren»."),
      vf("Estuvieron dos horas en la Alhambra.", false, "«Estuvimos allí cuatro horas»."),
      vf("El Albaicín es un barrio moderno.", false, "Es «un barrio antiguo con calles muy estrechas»."),
      vf("Samuel quiere visitar Granada otra vez.", true, "«Samuel quiere volver en primavera»."),
    ],
    glossary: [
      ["entrada", "billete para entrar en un monumento, un museo o un cine"],
      ["precioso, preciosa", "muy bonito"],
      ["estrecho, estrecha", "con poco espacio de un lado a otro"],
      ["tapa", "pequeña porción de comida que se sirve con la bebida"],
      ["así que", "por eso"],
      ["volver", "ir otra vez a un lugar"],
    ],
    talk: ["¿Cuál fue tu último viaje? ¿Con quién fuiste?", "¿Qué hiciste el fin de semana pasado?", "¿Prefieres viajar en tren, en avión o en coche? ¿Por qué?"],
    write: "Escribe un correo a un amigo (70–80 palabras) y cuéntale un fin de semana especial: adónde fuiste, con quién, qué hiciste y qué tiempo hacía.",
  },
  {
    slug: "los-veranos-en-casa-de-mi-abuela",
    level: "A2",
    title: "Los veranos en casa de mi abuela",
    kind: "Entrada de blog personal",
    practises: "pretérito imperfecto para hablar de hábitos del pasado; antes y ahora, ya no y todavía",
    paragraphs: [
      "Cuando era niño, pasaba todos los veranos en el pueblo de mi abuela Rosario. Era un pueblo pequeño de montaña: tenía una plaza, una iglesia, una panadería y un bar.",
      "La vida allí era muy diferente. Me levantaba tarde y desayunaba pan con mantequilla en la cocina. Por las mañanas ayudaba a mi abuela en el huerto y por las tardes iba al río con mis primos. Nadábamos, jugábamos al fútbol y comíamos bocadillos. No teníamos teléfono móvil ni internet, pero nunca estábamos aburridos.",
      "Por la noche, toda la familia cenaba en el patio. Mi abuela contaba historias de su juventud y nosotros mirábamos las estrellas.",
      "Ahora vivo en una ciudad grande y trabajo muchas horas. Voy al pueblo solo una semana al año. La casa de mi abuela está igual, pero el bar está cerrado y en el río ya no hay niños. Yo todavía me acuerdo de aquellos veranos: fueron los mejores de mi vida.",
    ],
    questions: [
      q("El pueblo de la abuela estaba en ", ".", ["la costa", "la montaña", "las afueras de una ciudad"], 1, "«Era un pueblo pequeño de montaña»."),
      q("Por las mañanas, el autor ", ".", ["iba al río", "jugaba al fútbol", "ayudaba en el huerto"], 2, "«Por las mañanas ayudaba a mi abuela en el huerto». Al río iba por las tardes."),
      q("En el río, los niños ", ".", ["pescaban", "nadaban y jugaban", "contaban historias"], 1, "«Nadábamos, jugábamos al fútbol y comíamos bocadillos»."),
      q("Por la noche, la familia cenaba en ", ".", ["el patio", "la cocina", "el bar"], 0, "«Toda la familia cenaba en el patio»."),
      q("Ahora el autor va al pueblo ", ".", ["todos los veranos", "una semana al año", "todos los fines de semana"], 1, "«Voy al pueblo solo una semana al año»."),
    ],
    trueFalse: [
      vf("En el pueblo había una panadería.", true, "«Tenía una plaza, una iglesia, una panadería y un bar»."),
      vf("Los niños se aburrían porque no tenían internet.", false, "«No teníamos teléfono móvil ni internet, pero nunca estábamos aburridos»."),
      vf("El bar del pueblo todavía está abierto.", false, "«El bar está cerrado»."),
      vf("El autor piensa que aquellos veranos fueron muy buenos.", true, "«Fueron los mejores de mi vida»."),
    ],
    glossary: [
      ["pueblo", "lugar más pequeño que una ciudad"],
      ["huerto", "terreno pequeño donde se cultivan verduras y frutas"],
      ["primo, prima", "hijo o hija de tu tío o de tu tía"],
      ["bocadillo", "pan con jamón, queso u otra comida dentro"],
      ["aburrido, aburrida", "sin nada interesante que hacer"],
      ["acordarse de", "tener algo en la memoria"],
    ],
    talk: ["¿Dónde pasabas los veranos cuando eras pequeño?", "¿A qué jugabas? ¿Con quién?", "¿Qué cosas hacías antes y ya no haces?"],
    write: "Escribe 70–80 palabras sobre tu infancia: dónde vivías, cómo era tu casa y qué hacías los fines de semana.",
  },
  {
    slug: "opiniones-del-restaurante-la-parra",
    level: "A2",
    title: "Opiniones del restaurante La Parra",
    kind: "Tres reseñas de clientes en internet",
    practises: "valorar con ser y estar, comparar, muy y demasiado; pretérito indefinido y pretérito perfecto",
    paragraphs: [
      "Restaurante La Parra · Opiniones de clientes",
      "Lorena (5 estrellas): «Fuimos el sábado para celebrar el cumpleaños de mi padre. Éramos ocho personas y nos dieron una mesa grande en la terraza. La comida estaba riquísima, sobre todo el arroz con verduras. Los camareros fueron muy amables y nos regalaron el postre. Es un poco caro, pero vale la pena».",
      "Iker (2 estrellas): «La comida está bien, pero el servicio es demasiado lento. Reservé una mesa para las nueve y esperamos cuarenta minutos. Además, había mucho ruido y no podíamos hablar. La sopa llegó fría. No pienso volver».",
      "Amira (4 estrellas): «He comido aquí tres veces este mes porque trabajo cerca. El menú del día cuesta doce euros y cambia todas las semanas. Los platos son sencillos, pero están muy buenos y son más baratos que en otros restaurantes del barrio. Lo único malo: al mediodía siempre está lleno y es mejor llegar antes de la una y media».",
    ],
    questions: [
      q("Lorena fue al restaurante para ", ".", ["una comida de trabajo", "celebrar un cumpleaños", "probar el menú del día"], 1, "«Fuimos el sábado para celebrar el cumpleaños de mi padre»."),
      q("A Lorena y a su familia les regalaron ", ".", ["el postre", "el arroz", "las bebidas"], 0, "«Los camareros fueron muy amables y nos regalaron el postre»."),
      q("Para Iker, el problema principal es ", ".", ["el precio", "la comida", "el servicio"], 2, "«La comida está bien, pero el servicio es demasiado lento»."),
      q("Amira come en La Parra porque ", ".", ["trabaja cerca", "vive en el barrio", "conoce a los camareros"], 0, "«He comido aquí tres veces este mes porque trabajo cerca»."),
      q("Según Amira, al mediodía es mejor llegar ", ".", ["después de las dos", "a las tres", "antes de la una y media"], 2, "«Siempre está lleno y es mejor llegar antes de la una y media»."),
    ],
    trueFalse: [
      vf("Lorena piensa que el restaurante es barato.", false, "«Es un poco caro, pero vale la pena»."),
      vf("Iker quiere volver al restaurante.", false, "«No pienso volver»."),
      vf("El menú del día es siempre igual.", false, "«Cambia todas las semanas»."),
      vf("Amira ha comido en La Parra varias veces.", true, "«He comido aquí tres veces este mes»."),
    ],
    glossary: [
      ["celebrar", "hacer una fiesta por algo especial"],
      ["riquísimo, riquísima", "muy rico, con muy buen sabor"],
      ["amable", "simpático y educado con otras personas"],
      ["valer la pena", "ser bueno aunque cueste dinero o esfuerzo"],
      ["lento, lenta", "que tarda mucho tiempo"],
      ["lleno, llena", "sin espacio libre"],
    ],
    talk: ["¿Cuál es tu restaurante favorito? ¿Qué pides normalmente?", "¿Has tenido alguna vez una mala experiencia en un restaurante? ¿Qué pasó?", "¿Lees opiniones en internet antes de elegir un restaurante o un hotel?"],
    write: "Escribe una opinión de 60–70 palabras sobre un restaurante, un bar o una cafetería que conoces: cuándo fuiste, qué comiste y cuántas estrellas le das.",
  },
  {
    slug: "aviso-a-los-vecinos",
    level: "A2",
    title: "Aviso a los vecinos",
    kind: "Aviso de una comunidad de vecinos",
    practises: "ir a + infinitivo para hablar de planes; obligación y permiso con hay que, se puede y no se puede",
    paragraphs: [
      "AVISO A LOS VECINOS DEL EDIFICIO",
      "Estimados vecinos:",
      "Del lunes 3 al viernes 7 de marzo, una empresa va a cambiar el ascensor del edificio. Los técnicos van a trabajar de ocho de la mañana a cinco de la tarde.",
      "Durante esa semana:",
      "· No se puede usar el ascensor. Hay que subir y bajar por la escalera.",
      "· El martes por la mañana, de nueve a doce, no va a haber luz en la escalera ni en el garaje.",
      "· No se pueden dejar bicicletas ni cochecitos de niño en la entrada, porque los técnicos necesitan ese espacio.",
      "· Los vecinos mayores o con problemas para caminar pueden pedir ayuda al portero, el señor Julián, para subir la compra.",
      "El ascensor nuevo va a ser más grande y más rápido, y va a gastar menos electricidad. Si todo va bien, el sábado 8 ya va a funcionar.",
      "Para más información, pueden llamar por las tardes a la administradora, Pilar Ochoa.",
      "Gracias por su paciencia.",
      "La comunidad de vecinos",
    ],
    questions: [
      q("Las obras duran ", ".", ["tres días", "cinco días", "ocho días"], 1, "Van «del lunes 3 al viernes 7 de marzo»: lunes, martes, miércoles, jueves y viernes."),
      q("Esa semana, los vecinos tienen que ", ".", ["usar la escalera", "dejar las bicicletas en la entrada", "llamar a los técnicos"], 0, "«No se puede usar el ascensor. Hay que subir y bajar por la escalera»."),
      q("El martes por la mañana no hay luz en ", ".", ["los pisos", "todo el edificio", "la escalera y el garaje"], 2, "«No va a haber luz en la escalera ni en el garaje»."),
      q("El señor Julián puede ayudar a ", ".", ["cambiar el ascensor", "subir la compra", "aparcar los coches"], 1, "Los vecinos mayores «pueden pedir ayuda al portero, el señor Julián, para subir la compra»."),
      q("El ascensor nuevo va a ser ", ".", ["más pequeño", "más lento", "más rápido"], 2, "«Va a ser más grande y más rápido»."),
    ],
    trueFalse: [
      vf("Los técnicos trabajan también por la noche.", false, "Trabajan «de ocho de la mañana a cinco de la tarde»."),
      vf("Se pueden dejar los cochecitos de niño en la entrada.", false, "«No se pueden dejar bicicletas ni cochecitos de niño en la entrada»."),
      vf("El ascensor nuevo va a gastar menos electricidad.", true, "«Va a gastar menos electricidad»."),
      vf("La administradora responde al teléfono por las mañanas.", false, "Pueden llamar «por las tardes»."),
    ],
    glossary: [
      ["vecino, vecina", "persona que vive en el mismo edificio o en la misma calle"],
      ["aviso", "texto corto con información importante"],
      ["obras", "trabajos para construir o arreglar algo"],
      ["portero, portera", "persona que trabaja en la entrada de un edificio y lo cuida"],
      ["la compra", "comida y productos que compras para casa"],
      ["gastar", "usar dinero, energía o agua"],
    ],
    talk: ["¿Cómo es tu edificio o tu calle? ¿Conoces a tus vecinos?", "¿Qué normas hay en tu edificio? ¿Qué no se puede hacer?", "¿Has tenido alguna vez un problema con un vecino?"],
    write: "Escribe un aviso de 50–60 palabras para tus vecinos: el sábado vas a hacer una fiesta en casa. Explica el día y la hora, y pide disculpas por el ruido.",
  },
  /* ------------------------------------------------------------------ B1 */
  {
    slug: "de-la-ciudad-al-pueblo",
    level: "B1",
    title: "De Madrid a un pueblo de trescientos habitantes",
    kind: "Testimonio en una revista",
    practises: "contraste de pasados para contar un cambio de vida; condicional y expresiones de valoración",
    paragraphs: [
      "Hace tres años, Clara Montes dejó Madrid, donde trabajaba en una agencia de publicidad, y se mudó a un pueblo de trescientos habitantes en la provincia de Teruel. Hoy nos cuenta cómo ha cambiado su vida.",
      "«En Madrid vivía para trabajar», explica. «Salía de casa a las siete y volvía a las nueve de la noche. Pagaba mucho por un piso pequeño y casi no veía a mis amigos. Un día me di cuenta de que no recordaba la última vez que había leído un libro entero».",
      "La oportunidad llegó cuando su empresa empezó a permitir el teletrabajo. Clara alquiló una casa con jardín por la mitad de lo que pagaba en la capital y se llevó a su gato. «Al principio fue difícil: el primer invierno me sentía muy sola y echaba de menos el cine y los restaurantes. Además, la conexión a internet fallaba a menudo».",
      "Poco a poco, todo mejoró. Empezó a ir a las reuniones de vecinos, aprendió a cultivar verduras y ahora da clases de informática a las personas mayores del pueblo. «Aquí la gente se conoce y se ayuda. Si estoy enferma, alguien me trae la compra».",
      "¿Volvería a la ciudad? «No lo creo. Quizá para pasar un fin de semana. Lo que más valoro es el tiempo: ahora desayuno sin prisa y trabajo mirando las montañas. Eso sí: si quieres venir a un pueblo, tienes que traer el trabajo contigo, porque aquí no hay mucho».",
    ],
    questions: [
      q("Clara se fue de Madrid porque ", ".", ["perdió su trabajo", "no tenía tiempo para su vida personal", "no le gustaba la publicidad"], 1, "«En Madrid vivía para trabajar»: salía a las siete, volvía a las nueve de la noche y casi no veía a sus amigos."),
      q("Clara pudo mudarse gracias a que ", ".", ["su empresa aceptó el teletrabajo", "encontró trabajo en el pueblo", "heredó una casa"], 0, "«La oportunidad llegó cuando su empresa empezó a permitir el teletrabajo»."),
      q("El primer invierno, Clara ", ".", ["estaba encantada con su nueva vida", "volvió a Madrid", "se sentía sola"], 2, "«El primer invierno me sentía muy sola y echaba de menos el cine y los restaurantes»."),
      q("Ahora Clara enseña ", " a las personas mayores del pueblo.", ["informática", "publicidad", "a cultivar verduras"], 0, "«Ahora da clases de informática a las personas mayores del pueblo». Cultivar verduras es algo que ella aprendió."),
      q("Clara recomienda irse a vivir a un pueblo ", ".", ["solo a las personas jubiladas", "solo si ya tienes un trabajo", "para encontrar trabajo fácilmente"], 1, "«Si quieres venir a un pueblo, tienes que traer el trabajo contigo, porque aquí no hay mucho»."),
    ],
    trueFalse: [
      vf("En Madrid, Clara pagaba poco por su piso.", false, "«Pagaba mucho por un piso pequeño»."),
      vf("La casa del pueblo le cuesta la mitad que el piso de Madrid.", true, "Alquiló una casa «por la mitad de lo que pagaba en la capital»."),
      vf("Al principio, internet funcionaba perfectamente.", false, "«La conexión a internet fallaba a menudo»."),
      vf("Clara está segura de que algún día volverá a vivir en la ciudad.", false, "A la pregunta de si volvería responde: «No lo creo. Quizá para pasar un fin de semana»."),
    ],
    glossary: [
      ["mudarse", "cambiar de casa o de ciudad"],
      ["darse cuenta de algo", "comprender o notar algo de repente"],
      ["teletrabajo", "trabajo que se hace desde casa con un ordenador"],
      ["echar de menos", "sentir tristeza porque algo o alguien no está"],
      ["fallar", "no funcionar bien"],
      ["sin prisa", "con tranquilidad, sin correr"],
    ],
    talk: ["¿Preferirías vivir en una gran ciudad o en un pueblo? ¿Por qué?", "¿Qué echarías de menos de tu ciudad en un pueblo pequeño?", "¿Conoces a alguien que cambió totalmente de vida? ¿Qué hizo?"],
    write: "Escribe 100–120 palabras sobre las ventajas y los inconvenientes de vivir en un pueblo. Da tu opinión con «creo que…» y «no creo que…».",
  },
  {
    slug: "carta-de-reclamacion",
    level: "B1",
    title: "Reclamación por una maleta perdida",
    kind: "Carta formal de reclamación",
    practises: "registro formal; pedir y exigir con presente de subjuntivo (les pido que…, espero que…)",
    paragraphs: [
      "Asunto: Reclamación por pérdida de equipaje",
      "Estimados señores:",
      "Me llamo Daniel Ferrer y les escribo para presentar una reclamación. El pasado 14 de mayo viajé con su compañía de Lima a Barcelona, con escala en Madrid. Cuando llegué a Barcelona, mi maleta no apareció.",
      "Ese mismo día rellené el formulario en la oficina del aeropuerto y un empleado me aseguró que recibiría la maleta en un plazo de 48 horas. Sin embargo, tardó seis días en llegar. Además, cuando por fin me la entregaron, estaba rota y faltaban dos objetos: una cámara de fotos y un regalo para mis padres.",
      "Durante esos días tuve que comprar ropa y productos de higiene, porque estaba en Barcelona por un viaje de trabajo y tenía reuniones con clientes. Les envío una copia de las facturas, que suman 185 euros, junto con las fotos de la maleta dañada.",
      "Por todo ello, les pido que me devuelvan el dinero de esas compras y que me paguen una indemnización por la maleta y por los objetos perdidos. También quiero que me expliquen por qué nadie ha respondido a mis tres correos anteriores.",
      "Espero que resuelvan este problema lo antes posible. Si no recibo una respuesta en quince días, tendré que presentar una queja ante la oficina del consumidor.",
      "Atentamente,",
      "Daniel Ferrer",
    ],
    questions: [
      q("Daniel escribe la carta para ", ".", ["agradecer un servicio", "presentar una queja y pedir una compensación", "cambiar la fecha de un vuelo"], 1, "«Les escribo para presentar una reclamación» y después pide que le devuelvan el dinero y le paguen una indemnización."),
      q("La maleta llegó ", ".", ["en 48 horas", "seis días después", "dos semanas después"], 1, "Le prometieron 48 horas, pero «tardó seis días en llegar»."),
      q("Cuando le entregaron la maleta, ", ".", ["estaba vacía", "no era la suya", "estaba rota y faltaban cosas"], 2, "«Estaba rota y faltaban dos objetos: una cámara de fotos y un regalo para mis padres»."),
      q("Daniel tuvo que comprar ropa porque ", ".", ["tenía reuniones de trabajo", "estaba de vacaciones", "quería hacer regalos"], 0, "«Estaba en Barcelona por un viaje de trabajo y tenía reuniones con clientes»."),
      q("Si la compañía no responde en quince días, Daniel ", ".", ["viajará otra vez a Lima", "dejará de escribir", "presentará una queja oficial"], 2, "«Tendré que presentar una queja ante la oficina del consumidor»."),
    ],
    trueFalse: [
      vf("El vuelo de Daniel era directo.", false, "Viajó de Lima a Barcelona «con escala en Madrid»."),
      vf("Un empleado le prometió la maleta en dos días.", true, "Le aseguró que la recibiría «en un plazo de 48 horas»."),
      vf("Daniel envía las facturas de sus compras.", true, "«Les envío una copia de las facturas, que suman 185 euros»."),
      vf("Es la primera vez que Daniel escribe a la compañía.", false, "Pregunta por qué nadie ha respondido a sus «tres correos anteriores»."),
    ],
    glossary: [
      ["reclamación", "queja formal por un mal servicio"],
      ["escala", "parada de un avión en una ciudad antes del destino final"],
      ["plazo", "tiempo máximo para hacer algo"],
      ["factura", "documento que demuestra lo que has pagado"],
      ["indemnización", "dinero que se paga por un daño o un problema"],
      ["dañado, dañada", "roto o en mal estado"],
    ],
    talk: ["¿Has perdido alguna vez una maleta o has tenido un problema en un viaje? ¿Qué pasó?", "¿Sueles reclamar cuando un servicio es malo? ¿Por qué?", "¿Qué es lo peor que te puede pasar en un aeropuerto?"],
    write: "Escribe una carta de reclamación de 100–120 palabras a un hotel: la habitación no era como en las fotos. Explica el problema y di qué quieres que hagan.",
  },
  {
    slug: "teletrabajo-si-o-no",
    level: "B1",
    title: "¿Teletrabajo sí o no?",
    kind: "Tres opiniones en un foro",
    practises: "dar y matizar opiniones: creo que + indicativo, no creo que + subjuntivo, es fundamental que + subjuntivo",
    paragraphs: [
      "FORO · ¿Es mejor trabajar desde casa?",
      "Rubén, programador: «Llevo cuatro años trabajando desde casa y no lo cambiaría por nada. Antes perdía dos horas al día en el metro; ahora uso ese tiempo para hacer deporte y cocinar. Mi empresa me paga internet y una silla buena. No creo que sea necesario ir a una oficina para trabajar bien: lo importante son los resultados, no las horas que pasas sentado».",
      "Marisol, diseñadora: «Para mí fue una mala experiencia. Vivo en un piso pequeño con mi pareja y trabajaba en la mesa de la cocina. Me costaba separar el trabajo de la vida personal: contestaba correos a las once de la noche. Además, echaba de menos tomar un café con mis compañeros. Desde que volví a la oficina duermo mejor. Entiendo que a otras personas les guste, pero no es para todo el mundo».",
      "Teo, jefe de equipo: «Creo que lo ideal es combinar las dos cosas. En mi equipo vamos a la oficina los martes y los jueves, y el resto de la semana cada uno decide. Las reuniones importantes y las ideas nuevas salen mejor cuando estamos juntos; el trabajo que necesita concentración se hace mejor en casa. Eso sí, es fundamental que la empresa confíe en sus empleados y que haya normas claras, por ejemplo, no escribir mensajes después de las seis».",
    ],
    questions: [
      q("Rubén usa el tiempo que antes perdía en el metro para ", ".", ["trabajar más horas", "hacer deporte y cocinar", "dormir más"], 1, "«Ahora uso ese tiempo para hacer deporte y cocinar»."),
      q("Según Rubén, lo más importante en el trabajo es ", ".", ["los resultados", "el horario", "la oficina"], 0, "«Lo importante son los resultados, no las horas que pasas sentado»."),
      q("A Marisol le resultaba difícil ", ".", ["usar el ordenador en casa", "hablar con su pareja", "separar el trabajo de su vida personal"], 2, "«Me costaba separar el trabajo de la vida personal: contestaba correos a las once de la noche»."),
      q("En el equipo de Teo, los empleados ", ".", ["trabajan siempre en casa", "van a la oficina dos días fijos", "van a la oficina todos los días"], 1, "«Vamos a la oficina los martes y los jueves, y el resto de la semana cada uno decide»."),
      q("Teo piensa que en casa se hace mejor el trabajo que ", ".", ["necesita concentración", "se hace en grupo", "exige ideas nuevas"], 0, "«El trabajo que necesita concentración se hace mejor en casa»."),
    ],
    trueFalse: [
      vf("La empresa de Rubén le paga la conexión a internet.", true, "«Mi empresa me paga internet y una silla buena»."),
      vf("Marisol trabajaba en una habitación preparada como oficina.", false, "«Trabajaba en la mesa de la cocina»."),
      vf("Marisol cree que el teletrabajo es malo para todo el mundo.", false, "«Entiendo que a otras personas les guste, pero no es para todo el mundo»."),
      vf("Teo propone no enviar mensajes de trabajo por la noche.", true, "Pone como ejemplo de norma clara «no escribir mensajes después de las seis»."),
    ],
    glossary: [
      ["programador, programadora", "persona que escribe programas informáticos"],
      ["costarle algo a alguien", "resultarle difícil"],
      ["pareja", "persona con la que tienes una relación sentimental"],
      ["concentración", "atención completa en una sola cosa"],
      ["confiar en alguien", "creer que va a hacer bien las cosas"],
      ["norma", "regla"],
    ],
    talk: ["¿Has trabajado o estudiado desde casa? ¿Cómo fue?", "¿Con cuál de las tres opiniones estás más de acuerdo? ¿Por qué?", "¿Crees que en el futuro habrá más oficinas o menos?"],
    write: "Escribe tu opinión en el foro (100–120 palabras). Usa «creo que…», «no creo que…» y «es importante que…».",
  },
  {
    slug: "aprender-un-idioma-despues-de-los-cuarenta",
    level: "B1",
    title: "Aprender un idioma después de los cuarenta",
    kind: "Artículo con consejos",
    practises: "recomendar con presente de subjuntivo; cuando y aunque + subjuntivo; futuro simple",
    paragraphs: [
      "Mucha gente piensa que los idiomas se aprenden de niño o no se aprenden nunca. Es verdad que los niños imitan mejor los sonidos, pero los adultos tienen otras ventajas: saben organizarse, entienden las explicaciones de gramática y, sobre todo, tienen una razón para estudiar.",
      "Elena Vargas, profesora de español desde hace veinte años, lo ve cada día en sus clases. «Mis alumnos de cincuenta o sesenta años avanzan más despacio al principio, pero no abandonan. Vienen porque quieren hablar con su nuera, viajar o trabajar en otro país, y esa motivación vale más que la memoria».",
      "¿Qué recomienda Elena? Primero, que estudies poco, pero todos los días: quince minutos diarios son mejores que dos horas el domingo. Segundo, que hables desde la primera semana, aunque cometas errores. «El error no es un fracaso: es información», dice. Tercero, que busques algo que te guste en ese idioma: una serie, canciones, recetas de cocina. Así el idioma deja de ser una asignatura y se convierte en parte de tu vida.",
      "También aconseja tener paciencia. «Cuando lleves seis meses, sentirás que no avanzas. Es normal: todos los estudiantes pasan por esa etapa. No te compares con los demás y recuerda por qué empezaste».",
      "Y un último consejo: celebra los pequeños logros. La primera vez que pidas un café sin pensar en la gramática, o que entiendas un chiste, sabrás que el esfuerzo ha valido la pena.",
    ],
    questions: [
      q("Según el texto, los adultos tienen la ventaja de que ", ".", ["imitan mejor los sonidos", "tienen más memoria", "saben organizarse y tienen un motivo para estudiar"], 2, "Los adultos «saben organizarse, entienden las explicaciones de gramática y, sobre todo, tienen una razón para estudiar»."),
      q("Los alumnos mayores de Elena ", ".", ["abandonan pronto", "avanzan despacio al principio, pero continúan", "aprenden más rápido que los jóvenes"], 1, "«Avanzan más despacio al principio, pero no abandonan»."),
      q("Elena recomienda estudiar ", ".", ["un poco cada día", "dos horas los domingos", "solo antes de un viaje"], 0, "«Quince minutos diarios son mejores que dos horas el domingo»."),
      q("Para Elena, un error es ", ".", ["un fracaso", "una pérdida de tiempo", "una información útil"], 2, "«El error no es un fracaso: es información»."),
      q("A los seis meses, es normal que el estudiante ", ".", ["sienta que no avanza", "hable sin errores", "quiera cambiar de profesor"], 0, "«Cuando lleves seis meses, sentirás que no avanzas. Es normal»."),
    ],
    trueFalse: [
      vf("El texto dice que es imposible aprender un idioma de adulto.", false, "Dice que los adultos tienen otras ventajas frente a los niños."),
      vf("Elena aconseja empezar a hablar solo cuando ya sabes bastante gramática.", false, "Recomienda «que hables desde la primera semana, aunque cometas errores»."),
      vf("Ver series o escuchar canciones ayuda a que el idioma forme parte de tu vida.", true, "Así «el idioma deja de ser una asignatura y se convierte en parte de tu vida»."),
      vf("Elena recomienda compararse con los compañeros para avanzar más.", false, "«No te compares con los demás»."),
    ],
    glossary: [
      ["ventaja", "algo bueno que tiene una persona o una situación"],
      ["abandonar", "dejar de hacer algo"],
      ["nuera", "esposa de tu hijo o de tu hija"],
      ["fracaso", "resultado muy malo"],
      ["etapa", "periodo, fase"],
      ["logro", "algo bueno que consigues con esfuerzo"],
    ],
    talk: ["¿Por qué estudias español? ¿Cuál es tu motivación?", "¿Qué haces fuera de clase para practicar?", "¿Cuál ha sido tu último pequeño logro en español?"],
    write: "Escribe 100–120 palabras con tus consejos para un amigo que quiere empezar a estudiar tu idioma. Usa «te recomiendo que…» y «es importante que…».",
  },
  /* ------------------------------------------------------------------ B2 */
  {
    slug: "la-semana-laboral-de-cuatro-dias",
    level: "B2",
    title: "La semana laboral de cuatro días",
    kind: "Artículo de opinión",
    practises: "conectores argumentativos; imperfecto de subjuntivo en estilo narrativo; para que y a pesar de",
    paragraphs: [
      "Trabajar cuatro días y descansar tres: lo que hace unos años parecía una utopía empieza a debatirse en serio en empresas y parlamentos. Sus defensores aseguran que los empleados rinden más cuando están descansados; sus críticos responden que no todos los sectores pueden permitírselo.",
      "La empresa de software donde trabaja Irene Salas hizo la prueba el año pasado. «Mantuvimos el mismo sueldo y redujimos la jornada a treinta y dos horas», cuenta. «Al principio temíamos que los clientes se quejaran, pero ocurrió lo contrario: como teníamos menos tiempo, eliminamos las reuniones inútiles y nos concentramos en lo importante». Tras seis meses, la dirección decidió que el cambio fuera definitivo.",
      "Sin embargo, sería ingenuo pensar que la fórmula sirve para todos. En un hospital, un restaurante o una fábrica, reducir horas significa contratar a más personal, y no todas las empresas pueden asumir ese coste. Además, hay quien advierte de un riesgo: que la misma carga de trabajo se comprima en menos días y que el estrés, en lugar de disminuir, aumente.",
      "A pesar de estas dudas, el debate ha puesto sobre la mesa una pregunta incómoda: ¿trabajamos muchas horas porque es necesario o por costumbre? Durante décadas hemos medido el compromiso de un empleado por el tiempo que pasa en su puesto, no por lo que consigue. Si la semana de cuatro días sirve para algo, es para recordarnos que estar ocupado no es lo mismo que ser productivo.",
      "Probablemente no exista una solución única. Habrá empresas que opten por el viernes libre, otras que prefieran jornadas más cortas y otras que no cambien nada. Lo que parece claro es que, para que cualquier modelo funcione, hace falta que empresarios y trabajadores negocien con datos y sin prejuicios. De lo contrario, la discusión seguirá siendo lo que ha sido hasta ahora: una guerra de opiniones.",
    ],
    questions: [
      q("Según los defensores de la semana de cuatro días, los empleados ", ".", ["cobran más", "rinden más si descansan", "prefieren trabajar los viernes"], 1, "«Sus defensores aseguran que los empleados rinden más cuando están descansados»."),
      q("En la empresa de Irene, la reducción de jornada sirvió para ", ".", ["perder clientes", "bajar los sueldos", "eliminar reuniones innecesarias"], 2, "«Como teníamos menos tiempo, eliminamos las reuniones inútiles y nos concentramos en lo importante»."),
      q("El autor considera que la medida ", ".", ["no puede aplicarse igual en todos los sectores", "debería ser obligatoria", "solo beneficia a las empresas"], 0, "«Sería ingenuo pensar que la fórmula sirve para todos»: en un hospital o en una fábrica obliga a contratar a más personal."),
      q("Uno de los riesgos que se mencionan es que ", ".", ["los empleados trabajen los fines de semana", "el estrés aumente al concentrar el trabajo", "los clientes cambien de empresa"], 1, "El riesgo es «que la misma carga de trabajo se comprima en menos días y que el estrés, en lugar de disminuir, aumente»."),
      q("Para el autor, el debate es útil porque ", ".", ["nos obliga a distinguir entre estar ocupado y ser productivo", "demuestra que todos debemos trabajar menos", "obliga a las empresas a contratar a más personal"], 0, "«Si la semana de cuatro días sirve para algo, es para recordarnos que estar ocupado no es lo mismo que ser productivo»."),
    ],
    trueFalse: [
      vf("En la empresa de Irene bajaron los sueldos al reducir la jornada.", false, "«Mantuvimos el mismo sueldo»."),
      vf("Los clientes de la empresa de Irene se quejaron del cambio.", false, "Temían que se quejaran, «pero ocurrió lo contrario»."),
      vf("Para un hospital, reducir horas implica contratar a más gente.", true, "«Reducir horas significa contratar a más personal»."),
      vf("El autor cree que existe un modelo válido para todas las empresas.", false, "«Probablemente no exista una solución única»."),
    ],
    glossary: [
      ["rendir", "producir buenos resultados en el trabajo"],
      ["jornada", "tiempo de trabajo de un día o de una semana"],
      ["ingenuo, ingenua", "que cree las cosas con demasiada facilidad"],
      ["asumir un coste", "aceptar un gasto y pagarlo"],
      ["carga de trabajo", "cantidad de trabajo que tiene una persona"],
      ["prejuicio", "opinión negativa que se tiene antes de conocer algo"],
    ],
    talk: ["¿Crees que la semana de cuatro días funcionaría en tu trabajo o en tu país? ¿Por qué?", "¿Estás de acuerdo con que estar ocupado no es lo mismo que ser productivo?", "Si tuvieras un día libre más a la semana, ¿qué harías con él?"],
    write: "Escribe un texto de opinión de 150–180 palabras a favor o en contra de la semana de cuatro días. Incluye dos argumentos, un contraargumento y una conclusión.",
  },
  {
    slug: "patinetes-en-la-acera",
    level: "B2",
    title: "Patinetes en la acera",
    kind: "Carta al director de un periódico",
    practises: "subjuntivo con verbos de sentimiento y valoración; proponer con que + subjuntivo; no… sino",
    paragraphs: [
      "Señor director:",
      "Le escribo como vecina del barrio de San Lorenzo para expresar mi preocupación por algo que, me temo, se ha convertido en costumbre: los patinetes eléctricos que circulan por las aceras.",
      "No tengo nada en contra de este medio de transporte. Al contrario: me parece estupendo que haya alternativas al coche y que los jóvenes se muevan sin contaminar. Lo que me indigna es que muchos usuarios confundan la acera con una pista de carreras. La semana pasada, uno de ellos estuvo a punto de atropellar a mi madre, que tiene ochenta y un años y camina con bastón. El chico ni siquiera se detuvo a preguntar si estaba bien.",
      "Sé que existe una normativa municipal que prohíbe circular por las zonas peatonales, pero de poco sirve una norma si nadie vigila que se cumpla. En los últimos meses no he visto a un solo agente poner una multa por este motivo. Tampoco ayuda que los carriles bici terminen de repente o que estén ocupados por coches mal aparcados: es comprensible que quien va en patinete busque un lugar más seguro, aunque eso no lo justifique.",
      "Por eso me gustaría proponer tres medidas. En primer lugar, que el ayuntamiento complete la red de carriles bici, de modo que nadie tenga excusa para subirse a la acera. En segundo lugar, que se organicen campañas informativas en institutos y universidades. Y, por último, que se sancione de verdad a quien ponga en peligro a los peatones.",
      "No pido que se prohíban los patinetes, sino que aprendamos a convivir. Las ciudades cambian y es lógico que nuestras calles se adapten, pero ese cambio no puede hacerse a costa de los más frágiles. Ojalá no tengamos que esperar a que ocurra una desgracia para tomarnos el problema en serio.",
      "Atentamente,",
      "Mercedes Luján",
    ],
    questions: [
      q("La autora escribe la carta para ", ".", ["pedir que se prohíban los patinetes", "denunciar un problema y proponer soluciones", "defender a los usuarios de patinete"], 1, "Expresa su preocupación, propone tres medidas y aclara: «No pido que se prohíban los patinetes, sino que aprendamos a convivir»."),
      q("Respecto a los patinetes eléctricos, la autora ", ".", ["los considera una buena alternativa al coche", "cree que contaminan demasiado", "piensa que solo deberían usarlos los jóvenes"], 0, "«Me parece estupendo que haya alternativas al coche y que los jóvenes se muevan sin contaminar»."),
      q("Según la carta, la normativa municipal no funciona porque ", ".", ["es demasiado estricta", "los vecinos no la conocen", "nadie controla su cumplimiento"], 2, "«De poco sirve una norma si nadie vigila que se cumpla»."),
      q("La autora entiende que algunos usuarios vayan por la acera porque ", ".", ["los carriles bici se interrumpen o están ocupados", "tienen prisa", "las multas son muy bajas"], 0, "Los carriles bici terminan de repente o están ocupados por coches mal aparcados, y por eso «es comprensible que quien va en patinete busque un lugar más seguro»."),
      q("Al final de la carta, la autora desea que ", ".", ["los peatones sean más prudentes", "los jóvenes dejen de usar el patinete", "se actúe antes de que haya un accidente grave"], 2, "«Ojalá no tengamos que esperar a que ocurra una desgracia para tomarnos el problema en serio»."),
    ],
    trueFalse: [
      vf("La madre de la autora fue atropellada por un patinete.", false, "El patinete «estuvo a punto de atropellar» a su madre: casi ocurrió, pero no ocurrió."),
      vf("El chico del patinete se interesó por el estado de la señora.", false, "«Ni siquiera se detuvo a preguntar si estaba bien»."),
      vf("La autora ha visto a varios agentes multar a usuarios de patinete.", false, "«No he visto a un solo agente poner una multa por este motivo»."),
      vf("Una de las propuestas es informar a los estudiantes.", true, "Propone «campañas informativas en institutos y universidades»."),
    ],
    glossary: [
      ["acera", "parte de la calle reservada para las personas que caminan"],
      ["indignar", "causar un enfado muy fuerte"],
      ["atropellar", "golpear un vehículo a una persona"],
      ["multa", "dinero que se paga por no cumplir una norma"],
      ["peatón", "persona que va a pie por la calle"],
      ["a costa de", "perjudicando a alguien o algo"],
    ],
    talk: ["¿Cómo es la convivencia entre peatones, bicicletas, patinetes y coches en tu ciudad?", "¿Qué te parecen las tres medidas que propone la autora? ¿Añadirías otra?", "¿Has escrito alguna vez una queja a un periódico, a una empresa o al ayuntamiento?"],
    write: "Escribe una carta al director de 150–180 palabras sobre un problema de tu barrio. Describe el problema, da un ejemplo y propón dos soluciones con «propongo que…» y «sería conveniente que…».",
  },
  {
    slug: "ropa-de-segunda-mano",
    level: "B2",
    title: "Ropa de segunda mano: ¿moda o necesidad?",
    kind: "Reportaje con testimonios",
    practises: "estilo indirecto en pasado (contó que, advirtió de que, preguntó si); léxico del consumo",
    paragraphs: [
      "Hace diez años, comprar ropa usada era, para muchos, algo de lo que no se presumía. Hoy las tiendas de segunda mano ocupan locales en las mejores calles y las aplicaciones para vender lo que ya no nos ponemos tienen millones de usuarios. ¿Qué ha cambiado?",
      "Para Lucía Ferrando, que abrió su tienda en Zaragoza hace seis años, la respuesta es sencilla. Nos contó que al principio la mayoría de sus clientes venía por necesidad, mientras que ahora muchos lo hacen por convicción. «Me dicen que no quieren seguir comprando camisetas que duran tres lavados», explicó. Añadió que sus mejores clientes tienen entre veinte y treinta años y que algunos presumen de no haber estrenado nada en todo el año.",
      "No todos comparten su entusiasmo. Andrés Mora, profesor de Economía, nos advirtió de que el fenómeno tiene una cara menos amable. Según él, vender con facilidad la ropa usada puede servir de excusa para comprar todavía más. «Si sé que voy a recuperar parte del dinero, me cuesta menos gastar», afirmó. También recordó que una prenda que viaja de un país a otro en un paquete individual no es precisamente ecológica.",
      "Entre los compradores, las motivaciones se mezclan. Paula, estudiante de veintidós años, reconoció que empezó por ahorrar y que ahora le divierte «la búsqueda del tesoro»: encontrar una chaqueta única por el precio de un menú. Su abuela, en cambio, le preguntó si no le daba vergüenza llevar la ropa de un desconocido. «Le contesté que ella heredaba los abrigos de sus hermanas y lo llamaba sentido común», dijo entre risas.",
      "Quizá ahí esté la clave. Lo que para una generación era signo de pobreza, para otra es una forma de consumir con cabeza. Queda por ver si se trata de un cambio profundo o de una moda más, de esas que, paradójicamente, también pasan.",
    ],
    questions: [
      q("Según el primer párrafo, hace diez años comprar ropa usada ", ".", ["estaba de moda", "no era motivo de orgullo", "solo podía hacerse por internet"], 1, "Era «algo de lo que no se presumía»."),
      q("Lucía Ferrando explica que ahora muchos de sus clientes compran ", ".", ["por convicción", "por necesidad", "por curiosidad"], 0, "Al principio la mayoría venía por necesidad, «mientras que ahora muchos lo hacen por convicción»."),
      q("El profesor Andrés Mora advierte de que vender fácilmente la ropa usada puede ", ".", ["reducir el consumo", "animar a comprar más", "arruinar a las tiendas"], 1, "«Puede servir de excusa para comprar todavía más»."),
      q("Paula empezó a comprar ropa de segunda mano para ", ".", ["cuidar el medio ambiente", "imitar a su abuela", "ahorrar"], 2, "«Reconoció que empezó por ahorrar»."),
      q("Con la respuesta que le dio a su abuela, Paula quiso decir que ", ".", ["reutilizar la ropa no es nada nuevo", "su abuela era pobre", "los abrigos de antes eran mejores"], 0, "Le recordó que ella «heredaba los abrigos de sus hermanas y lo llamaba sentido común»."),
    ],
    trueFalse: [
      vf("Las tiendas de segunda mano siguen estando en calles poco comerciales.", false, "Hoy «ocupan locales en las mejores calles»."),
      vf("Los mejores clientes de Lucía son personas mayores.", false, "«Tienen entre veinte y treinta años»."),
      vf("Según Andrés Mora, enviar una prenda en un paquete individual tiene un coste ecológico.", true, "Una prenda que viaja así «no es precisamente ecológica»."),
      vf("El autor está convencido de que el cambio será duradero.", false, "«Queda por ver si se trata de un cambio profundo o de una moda más»."),
    ],
    glossary: [
      ["presumir de algo", "mostrarlo con orgullo"],
      ["estrenar", "usar una cosa por primera vez"],
      ["convicción", "idea firme en la que alguien cree"],
      ["prenda", "cada una de las piezas de ropa"],
      ["heredar", "recibir algo de un familiar"],
      ["consumir con cabeza", "comprar de manera inteligente y responsable"],
    ],
    talk: ["¿Compras o vendes ropa de segunda mano? ¿Por qué?", "¿Estás de acuerdo con el profesor Mora en que vender fácilmente nos anima a comprar más?", "¿Qué cosas eran signo de pobreza para tus abuelos y hoy están bien vistas?"],
    write: "Resume en 120–150 palabras las opiniones de Lucía, Andrés y Paula en estilo indirecto (dijo que…, explicó que…, advirtió de que…) y añade tu propia opinión.",
  },
  {
    slug: "entrevista-a-una-interprete",
    level: "B2",
    title: "«Interpretar no es cambiar palabras»",
    kind: "Entrevista a una intérprete de conferencias",
    practises: "condicionales irreales de pasado (si hubiera…, habría…); ojalá + pluscuamperfecto de subjuntivo",
    paragraphs: [
      "Sara Benítez lleva quince años trabajando como intérprete de conferencias. Hablamos con ella sobre un oficio tan visible como desconocido.",
      "¿Cómo llegó a esta profesión?",
      "Por casualidad. Estudié Derecho y, si no me hubiera ido un año a Berlín con una beca, hoy sería abogada. Allí me di cuenta de que lo que de verdad me apasionaba era pasar de una lengua a otra. Cuando volví, me matriculé en un máster de interpretación.",
      "¿Qué es lo más difícil de su trabajo?",
      "La gente cree que es el vocabulario técnico, pero eso se prepara. Lo difícil es el humor. Si un ponente cuenta un chiste que solo funciona en su idioma, tienes dos segundos para decidir qué haces. Una vez, un orador hizo un juego de palabras intraducible y yo dije por el micrófono: «El ponente acaba de contar un chiste; por favor, ríanse». Y se rieron.",
      "¿Alguna vez se ha equivocado gravemente?",
      "Claro. En mis primeros años confundí una cifra en una negociación y dije «millones» en lugar de «miles». Me di cuenta enseguida y rectifiqué, pero pasé una semana sin dormir. Si hubiera tenido más experiencia, habría pedido una pausa antes de seguir. Hoy sé que reconocer un error a tiempo es parte del oficio.",
      "¿Teme que las máquinas la sustituyan?",
      "Las máquinas traducen cada vez mejor los textos previsibles, y sería absurdo negarlo. Pero interpretar no es cambiar palabras, sino entender intenciones: una ironía, un silencio, un «ya veremos» que en realidad significa «no». Mientras las personas sigan diciendo una cosa para dar a entender otra, harán falta intérpretes.",
      "¿Qué le diría a alguien que empieza?",
      "Que lea de todo, incluso lo que no le interese. Y que no espere a hablar perfectamente para lanzarse. Ojalá alguien me lo hubiera dicho a mí: desperdicié años enteros por miedo a no estar a la altura.",
    ],
    questions: [
      q("Sara se hizo intérprete ", ".", ["por tradición familiar", "tras una estancia en el extranjero", "porque no encontró trabajo de abogada"], 1, "«Si no me hubiera ido un año a Berlín con una beca, hoy sería abogada»: allí se dio cuenta de lo que le apasionaba."),
      q("Para Sara, lo más complicado de interpretar es ", ".", ["el vocabulario técnico", "las cifras", "el humor"], 2, "«La gente cree que es el vocabulario técnico, pero eso se prepara. Lo difícil es el humor»."),
      q("Cuando un orador hizo un juego de palabras intraducible, Sara ", ".", ["pidió al público que se riera", "tradujo el chiste palabra por palabra", "se quedó en silencio"], 0, "Dijo por el micrófono: «El ponente acaba de contar un chiste; por favor, ríanse»."),
      q("Tras equivocarse con una cifra, Sara ", ".", ["perdió su trabajo", "lo corrigió de inmediato", "no dijo nada"], 1, "«Me di cuenta enseguida y rectifiqué»."),
      q("Sara cree que seguirán haciendo falta intérpretes porque ", ".", ["las máquinas no traducen bien ningún texto", "los clientes desconfían de la tecnología", "las personas no siempre dicen lo que quieren decir"], 2, "«Mientras las personas sigan diciendo una cosa para dar a entender otra, harán falta intérpretes»."),
    ],
    trueFalse: [
      vf("Sara estudió Traducción desde el principio.", false, "«Estudié Derecho»."),
      vf("Si no hubiera ido a Berlín, probablemente hoy sería abogada.", true, "«Si no me hubiera ido un año a Berlín con una beca, hoy sería abogada»."),
      vf("Hoy Sara piensa que, tras su error, habría sido mejor pedir una pausa.", true, "«Si hubiera tenido más experiencia, habría pedido una pausa antes de seguir»."),
      vf("Sara aconseja no lanzarse a hablar hasta dominar perfectamente el idioma.", false, "Aconseja «que no espere a hablar perfectamente para lanzarse»."),
    ],
    glossary: [
      ["beca", "ayuda económica para estudiar"],
      ["ponente", "persona que habla en una conferencia"],
      ["juego de palabras", "frase graciosa que usa los dos sentidos de una palabra"],
      ["rectificar", "corregir lo que se ha dicho o hecho"],
      ["dar a entender", "comunicar algo sin decirlo directamente"],
      ["estar a la altura", "ser tan bueno como la situación exige"],
    ],
    talk: ["¿Qué cualidades crees que necesita un buen intérprete?", "¿Recuerdas algún malentendido divertido o grave por culpa del idioma?", "Si no hubieras elegido tu profesión o tus estudios actuales, ¿a qué te habrías dedicado?"],
    write: "Escribe 150–180 palabras sobre una decisión que cambió tu vida. Usa al menos dos frases con «si no hubiera…, (no) habría…».",
  },
  /* ------------------------------------------------------------------ C1 */
  {
    slug: "elogio-del-aburrimiento",
    level: "C1",
    title: "Elogio del aburrimiento",
    kind: "Columna de opinión",
    practises: "ironía y matización; subjuntivo en subordinadas complejas (no vaya a ser que, puede que, quien + subjuntivo)",
    paragraphs: [
      "Hubo un tiempo, no tan lejano, en que uno podía aburrirse con toda tranquilidad. Bastaba una sala de espera, un trayecto en autobús o una tarde de domingo para que la mente, privada de estímulos, se pusiera a divagar. Hoy esa experiencia se ha vuelto casi clandestina. En cuanto asoma un minuto vacío, lo rellenamos con la pantalla que llevamos en el bolsillo, no vaya a ser que nos sorprendamos pensando.",
      "No pretendo sumarme al coro de quienes culpan a la tecnología de todos los males; al fin y al cabo, escribo estas líneas en un ordenador y las enviaré por correo electrónico. Lo que me inquieta no es el aparato, sino la convicción, tan extendida como poco discutida, de que cada instante debe ser aprovechado. Hemos convertido el ocio en una tarea más: series pendientes, pódcast atrasados, listas de lugares que hay que visitar antes de morir. Hasta el descanso ha de ser productivo, y quien se queda mirando por la ventana parece estar perdiendo algo, aunque nadie sepa decir exactamente qué.",
      "Y, sin embargo, cualquiera que haya tenido una buena idea sabe que rara vez llega cuando se la convoca. Aparece en la ducha, en un paseo sin rumbo, en ese duermevela en que las preocupaciones se desordenan. No hace falta invocar a ningún sabio para sospechar que la mente necesita tiempo muerto del mismo modo que el campo necesita barbecho: un periodo en que, aparentemente, no ocurre nada, y gracias al cual todo lo demás resulta posible.",
      "Los niños, por cierto, lo saben mejor que nosotros. Del «me aburro» de una tarde de verano han salido cabañas, obras de teatro y sociedades secretas. Si corremos a llenarles la agenda de actividades o a ponerles una pantalla delante, quizá los libremos del tedio, pero también del descubrimiento de que uno puede hacerse compañía a sí mismo.",
      "No propongo, claro está, una cruzada contra el entretenimiento, ni que nos retiremos a una cueva. Me conformaría con algo más modesto: que la próxima vez que el tren se retrase resistamos, siquiera unos minutos, la tentación de sacar el teléfono. Puede que no ocurra nada memorable. Puede, incluso, que nos aburramos de verdad. Pero no descarto que, entre un bostezo y otro, se nos ocurra algo por lo que haya merecido la pena esperar.",
    ],
    questions: [
      q("Según el autor, hoy en día aburrirse ", ".", ["es más fácil que nunca", "resulta casi imposible, porque llenamos cada momento vacío", "está mal visto solo entre los jóvenes"], 1, "«En cuanto asoma un minuto vacío, lo rellenamos con la pantalla que llevamos en el bolsillo»."),
      q("El autor aclara que su crítica no se dirige contra la tecnología, sino contra ", ".", ["la idea de que hay que aprovechar cada instante", "las series y los pódcast", "quienes trabajan demasiado"], 0, "«Lo que me inquieta no es el aparato, sino la convicción […] de que cada instante debe ser aprovechado»."),
      q("La comparación con el barbecho sirve para explicar que ", ".", ["el campo exige más trabajo que la ciudad", "la mente rinde más cuanto más se la estimula", "los periodos de aparente inactividad son necesarios"], 2, "El barbecho es «un periodo en que, aparentemente, no ocurre nada, y gracias al cual todo lo demás resulta posible»."),
      q("Respecto a los niños, el autor sostiene que el aburrimiento ", ".", ["debe evitarse con actividades", "favorece la creatividad y la autonomía", "es consecuencia de las pantallas"], 1, "Del «me aburro» han salido cabañas y obras de teatro, y con él llega «el descubrimiento de que uno puede hacerse compañía a sí mismo»."),
      q("La propuesta final del autor puede calificarse de ", ".", ["radical", "nostálgica", "modesta"], 2, "«Me conformaría con algo más modesto»: resistir unos minutos la tentación de sacar el teléfono."),
    ],
    trueFalse: [
      vf("El autor escribe sus artículos a mano para evitar la tecnología.", false, "«Escribo estas líneas en un ordenador y las enviaré por correo electrónico»."),
      vf("Según el texto, el ocio actual se parece cada vez más a una obligación.", true, "«Hemos convertido el ocio en una tarea más»."),
      vf("El autor afirma que las buenas ideas surgen cuando uno se concentra en buscarlas.", false, "Una buena idea «rara vez llega cuando se la convoca»."),
      vf("El autor garantiza que, sin el teléfono, tendremos una gran idea.", false, "«Puede que no ocurra nada memorable»: el autor solo dice «no descarto que […] se nos ocurra algo»."),
    ],
    glossary: [
      ["divagar", "dejar que el pensamiento vaya de un tema a otro sin dirección"],
      ["clandestino, clandestina", "que se hace a escondidas"],
      ["duermevela", "estado entre el sueño y la vigilia"],
      ["barbecho", "tierra que se deja sin cultivar un tiempo para que se recupere"],
      ["tedio", "aburrimiento profundo"],
      ["conformarse con algo", "aceptarlo aunque no sea todo lo que se desea"],
    ],
    talk: ["¿Te resulta fácil quedarte un rato sin hacer nada, o enseguida buscas una distracción?", "¿Compartes la idea de que en nuestra sociedad hasta el descanso ha de ser productivo?", "¿Dónde y cuándo se te ocurren las mejores ideas?"],
    write: "Escribe una columna de 220–250 palabras titulada «Elogio de…» (la lentitud, el silencio, la siesta, perderse…). Defiende con ironía algo que normalmente se considera una pérdida de tiempo.",
  },
  {
    slug: "palabras-con-pasaporte",
    level: "C1",
    title: "Palabras con pasaporte",
    kind: "Texto divulgativo sobre la lengua",
    practises: "léxico culto y precisión; conectores de matización (no obstante, en rigor, a lo sumo, lejos de)",
    paragraphs: [
      "Cualquier estudiante de español descubre tarde o temprano que hay palabras que se resisten a viajar. No es que sean difíciles de pronunciar ni que escondan una gramática endiablada: sencillamente, al intentar llevarlas a otra lengua, lo que cabía en un término exige de pronto una frase entera.",
      "El ejemplo más citado es «sobremesa», ese rato que se pasa charlando en la mesa una vez terminada la comida. No designa el postre ni el café, sino el tiempo mismo, y con él toda una manera de entender las comidas, en la que levantarse nada más acabar el plato roza la descortesía. Algo parecido sucede con «madrugar», que en inglés obliga a explicar que uno se ha levantado muy temprano, o con «estrenar», verbo que condensa la pequeña emoción de usar algo por primera vez, sea un abrigo, un coche o una casa. Y quien pasa frío con facilidad agradecerá disponer de un adjetivo hecho a su medida: «friolero» en España, «friolento» en buena parte de América.",
      "Conviene, no obstante, desconfiar de las listas de «palabras intraducibles» que circulan por internet. En rigor, ninguna lo es: los traductores las trasladan a diario, solo que recurriendo a un rodeo. Lo que estas voces revelan no es que unos pueblos sientan lo que otros ignoran, sino qué experiencias ha considerado cada comunidad lo bastante frecuentes o valiosas como para acuñarles un nombre propio. Que el español tenga un verbo para «merendar» no demuestra que en otros lugares no se coma a media tarde; indica, a lo sumo, que aquí la costumbre adquirió rango de institución.",
      "El fenómeno, por supuesto, funciona en ambas direcciones. El español ha tenido que tomar prestados «el software» y «el marketing», y contempla con cierta envidia la «saudade» portuguesa o ese término alemán que nombra la alegría por el mal ajeno. Lejos de empobrecer una lengua, estos huecos la invitan a ingeniárselas: a componer, a adaptar o, sencillamente, a adoptar.",
      "Para quien aprende un idioma, tropezar con una de estas palabras es una suerte más que un obstáculo. Obliga a abandonar la ilusión de que hablar otra lengua consiste en cambiar las etiquetas de un mundo idéntico, y permite asomarse, aunque sea por una rendija, a otra forma de ordenar la vida cotidiana. Al fin y al cabo, nadie entiende del todo qué es una sobremesa hasta que se queda a una.",
    ],
    questions: [
      q("Según el primer párrafo, ciertas palabras «se resisten a viajar» porque ", ".", ["son difíciles de pronunciar", "su gramática es muy compleja", "en otra lengua requieren una explicación más larga"], 2, "«Al intentar llevarlas a otra lengua, lo que cabía en un término exige de pronto una frase entera»."),
      q("La palabra «sobremesa» se refiere a ", ".", ["el tiempo de conversación tras la comida", "el postre y el café", "el mantel que cubre la mesa"], 0, "Es «ese rato que se pasa charlando en la mesa una vez terminada la comida»; «no designa el postre ni el café»."),
      q("El autor desconfía de las listas de palabras intraducibles porque ", ".", ["contienen errores", "en realidad todas pueden traducirse mediante un rodeo", "solo incluyen palabras del español"], 1, "«En rigor, ninguna lo es: los traductores las trasladan a diario, solo que recurriendo a un rodeo»."),
      q("Que exista el verbo «merendar» indica que ", ".", ["solo en los países hispanohablantes se come a media tarde", "el español tiene más verbos que otras lenguas", "esa costumbre tiene un peso especial en la cultura"], 2, "«Indica, a lo sumo, que aquí la costumbre adquirió rango de institución»."),
      q("Para el autor, encontrar una de estas palabras al aprender un idioma es ", ".", ["una oportunidad de entender otra forma de vida", "un obstáculo inevitable", "una prueba de que los idiomas no pueden compararse"], 0, "Es «una suerte más que un obstáculo», porque permite asomarse «a otra forma de ordenar la vida cotidiana»."),
    ],
    trueFalse: [
      vf("En España y en América se usa la misma palabra para quien pasa frío con facilidad.", false, "«Friolero» en España, «friolento» en buena parte de América."),
      vf("El autor sostiene que quien carece de una palabra tampoco conoce la experiencia que nombra.", false, "Estas palabras no revelan «que unos pueblos sientan lo que otros ignoran»."),
      vf("El español también toma de otras lenguas términos que no tenía.", true, "«Ha tenido que tomar prestados “el software” y “el marketing”»."),
      vf("Según el texto, los huecos léxicos empobrecen una lengua.", false, "«Lejos de empobrecer una lengua, estos huecos la invitan a ingeniárselas»."),
    ],
    glossary: [
      ["endiablado, endiablada", "muy complicado"],
      ["rozar", "estar muy cerca de algo"],
      ["condensar", "reunir mucho contenido en poco espacio"],
      ["rodeo", "manera indirecta de decir algo, con más palabras"],
      ["acuñar", "crear una palabra o una expresión nueva"],
      ["rendija", "abertura larga y estrecha"],
    ],
    talk: ["¿Qué palabra de tu lengua echas de menos cuando hablas español? ¿Cómo la explicarías?", "¿Hay alguna palabra del español que te guste solo por cómo suena?", "¿Crees que la lengua que hablamos influye en nuestra manera de ver el mundo?"],
    write: "Elige una palabra de tu lengua que no tenga equivalente exacto en español y escribe un texto divulgativo de 220–250 palabras: qué significa, cuándo se usa y qué revela de tu cultura.",
  },
  {
    slug: "la-ultima-clienta",
    level: "C1",
    title: "La última clienta",
    kind: "Relato breve",
    practises: "comprensión de implícitos; tiempos de la narración y estilo indirecto libre; léxico descriptivo",
    paragraphs: [
      "Faltaban veinte minutos para las ocho cuando sonó la campanilla de la puerta. Anselmo no levantó la vista del mostrador. Llevaba toda la tarde envolviendo en papel de periódico lo poco que quedaba en las vitrinas, y no estaba dispuesto a que un curioso de última hora le estropeara la despedida. Cuarenta y dos años abriendo la relojería a las nueve en punto le daban derecho, pensaba, a cerrarla sin testigos.",
      "—Perdone —dijo una voz de mujer—. Ya sé que cierra.",
      "—Cierro para siempre, señora. Mañana esto será una tienda de teléfonos.",
      "Lo dijo sin amargura, como quien informa del tiempo. Solo entonces la miró. Era una anciana menuda, con un abrigo demasiado grande para la estación, que sostenía entre las manos un pañuelo anudado. Lo deshizo sobre el cristal con una lentitud ceremoniosa. Dentro había un reloj de pulsera de hombre, de esfera amarillenta, parado a las cuatro y diez.",
      "Anselmo se caló las gafas por pura costumbre. No le hizo falta abrir la tapa para reconocer el pequeño arañazo junto a la corona: se lo había hecho él mismo, con un destornillador torpe, la primera semana de aprendiz. Su maestro le había obligado a confesárselo al cliente, un joven que iba a casarse aquel sábado y que, en lugar de enfadarse, se había echado a reír. Desde entonces habían pasado por sus manos miles de relojes, pero aquel era el único que recordaba haber estropeado antes de arreglarlo.",
      "—Era de mi marido —dijo ella—. Decía que la marca le traía suerte.",
      "—¿Quiere que lo ponga en marcha? Es cosa de media hora. No le cobraré.",
      "La mujer negó con la cabeza, casi alarmada.",
      "—No, por Dios. Se paró solo, la tarde en que él… —dejó la frase en el aire—. Yo únicamente quería que lo viera usted. Él siempre decía que, si algún día le pasaba algo, se lo trajera al chico del destornillador. No imaginaba que tardaría tanto en decidirme.",
      "Anselmo tardó en contestar. Fuera, alguien bajaba ya la persiana del bar de enfrente.",
      "—Pues ha llegado usted justo a tiempo —dijo al fin, y se sorprendió de que le temblara la voz.",
      "Envolvió el reloj en el mismo pañuelo, sin tocarle las agujas, y se lo devolvió. Luego, por primera vez en cuarenta y dos años, dio la vuelta al cartel de la puerta diez minutos antes de la hora.",
    ],
    questions: [
      q("Al principio, Anselmo no levanta la vista porque ", ".", ["está reparando un reloj", "quiere pasar a solas sus últimos momentos en la tienda", "no ha oído la campanilla"], 1, "«No estaba dispuesto a que un curioso de última hora le estropeara la despedida»: creía tener derecho a cerrar «sin testigos»."),
      q("Anselmo reconoce el reloj gracias a ", ".", ["una marca que él mismo le hizo de joven", "un nombre grabado en la tapa", "la descripción de la mujer"], 0, "Reconoce «el pequeño arañazo junto a la corona: se lo había hecho él mismo […] la primera semana de aprendiz»."),
      q("Cuando el aprendiz confesó su error, el cliente ", ".", ["exigió un reloj nuevo", "se quejó al maestro", "reaccionó con buen humor"], 2, "«En lugar de enfadarse, se había echado a reír»."),
      q("La mujer no quiere que arreglen el reloj porque ", ".", ["no puede pagarlo", "marca la hora en que murió su marido", "prefiere venderlo"], 1, "«Se paró solo, la tarde en que él…»: la frase queda en el aire, pero se entiende que fue la tarde en que murió."),
      q("Al final del relato, Anselmo ", ".", ["cierra antes de la hora, conmovido por la visita", "decide no cerrar la relojería", "se queda con el reloj como recuerdo"], 0, "Le tiembla la voz y, «por primera vez en cuarenta y dos años», da la vuelta al cartel «diez minutos antes de la hora»."),
    ],
    trueFalse: [
      vf("La relojería seguirá abierta con otro dueño.", false, "«Mañana esto será una tienda de teléfonos»."),
      vf("El marido de la mujer creía que el arañazo le daba suerte.", true, "«Decía que la marca le traía suerte»."),
      vf("El marido había pedido que, si le ocurría algo, llevaran el reloj a Anselmo.", true, "Decía que, si le pasaba algo, se lo trajera «al chico del destornillador»."),
      vf("Anselmo pone el reloj en hora antes de devolverlo.", false, "Lo envuelve «sin tocarle las agujas»."),
    ],
    glossary: [
      ["mostrador", "mesa larga de una tienda donde se atiende a los clientes"],
      ["menudo, menuda", "pequeño y delgado"],
      ["esfera", "parte del reloj donde están los números"],
      ["calarse las gafas", "ponérselas bien ajustadas"],
      ["arañazo", "raya superficial hecha con algo que corta o raspa"],
      ["persiana", "cierre metálico que cubre la puerta o el escaparate de una tienda"],
    ],
    talk: ["¿Por qué crees que la mujer tardó tanto en ir a la relojería?", "¿Guardas algún objeto que no funciona, pero que no tirarías nunca?", "¿Qué tiendas o lugares de tu infancia han desaparecido? ¿Qué hay ahora en su lugar?"],
    write: "Continúa el relato (220–250 palabras): ¿qué hace Anselmo al día siguiente? Mantén el narrador en tercera persona y el tono contenido del texto.",
  },
  {
    slug: "el-anonimato-en-internet",
    level: "C1",
    title: "El anonimato en internet: ¿derecho o coartada?",
    kind: "Ensayo argumentativo",
    practises: "estructuras concesivas y consecutivas de registro culto (si bien, por más que, de ahí que); refutar argumentos",
    paragraphs: [
      "Cada cierto tiempo, a raíz de alguna campaña de acoso en las redes, resurge la propuesta de obligar a los usuarios a identificarse con su nombre real. El razonamiento parece impecable: si quien insulta tuviera que dar la cara, se lo pensaría dos veces. Sin embargo, la cuestión dista de ser tan sencilla, y conviene examinarla antes de aplaudir o rechazar la medida.",
      "Quienes defienden el fin del anonimato sostienen que la máscara favorece lo peor de cada cual. Amparados en un seudónimo, individuos que jamás levantarían la voz en una reunión de vecinos se permiten amenazar a desconocidos. De ahí que consideren razonable exigir en la plaza digital lo mismo que en la física: que cada uno responda de sus palabras.",
      "Ahora bien, el argumento pasa por alto varios hechos incómodos. El primero, que no son pocos los insultos que se profieren ya a cara descubierta, con nombre, apellidos y fotografía; por lo visto, la vergüenza no es un freno tan eficaz como suponíamos. El segundo, que el anonimato no protege únicamente al agresor. También ampara a quien denuncia irregularidades en su empresa, a quien busca información sobre una enfermedad que prefiere no hacer pública o a quien vive en un país donde opinar puede costar caro. Por más que nos indigne el acosador, suprimir el anonimato para castigarlo equivaldría a derribar un edificio para acabar con una gotera.",
      "Cabría objetar que existen soluciones intermedias. Si bien es cierto que un registro obligatorio custodiado por las plataformas permitiría identificar al infractor solo por orden judicial, no lo es menos que acumular los datos de millones de personas en manos de unas pocas empresas genera un riesgo considerable: basta una filtración para que la cura resulte peor que la enfermedad.",
      "Tal vez el debate esté mal planteado. El problema no reside tanto en que ignoremos quién habla como en que la agresión salga gratis. Mientras las plataformas obtengan beneficios de los contenidos que más indignación provocan, tendrán escasos incentivos para moderarlos, lleven o no firma. Antes que desenmascarar a todos, quizá convendría exigir a quien administra la plaza que la mantenga transitable.",
      "No se trata, en suma, de elegir entre un internet de rostros y uno de máscaras, sino de decidir qué conductas estamos dispuestos a tolerar y quién ha de responder cuando se cruzan los límites. Lo demás es confundir el síntoma con la causa.",
    ],
    questions: [
      q("La propuesta de acabar con el anonimato suele reaparecer ", ".", ["tras casos de acoso en las redes", "antes de las elecciones", "cuando lo piden las plataformas"], 0, "Resurge «a raíz de alguna campaña de acoso en las redes»."),
      q("Los partidarios de la identificación obligatoria comparan internet con ", ".", ["una reunión de vecinos sin normas", "un espacio público donde cada uno responde de lo que dice", "un edificio con goteras"], 1, "Consideran razonable «exigir en la plaza digital lo mismo que en la física: que cada uno responda de sus palabras»."),
      q("Con la imagen del edificio y la gotera, el autor quiere decir que suprimir el anonimato sería ", ".", ["una medida desproporcionada", "una solución barata", "una reforma necesaria"], 0, "Equivaldría a «derribar un edificio para acabar con una gotera»: un remedio mucho mayor que el problema."),
      q("El inconveniente de un registro custodiado por las plataformas es que ", ".", ["impediría actuar a los jueces", "nadie querría registrarse", "concentraría datos que podrían filtrarse"], 2, "«Acumular los datos de millones de personas en manos de unas pocas empresas genera un riesgo considerable: basta una filtración»."),
      q("Según el autor, el verdadero problema es que ", ".", ["no sabemos quién escribe", "agredir no tiene consecuencias y a las plataformas les resulta rentable", "los usuarios no leen las normas"], 1, "«El problema no reside tanto en que ignoremos quién habla como en que la agresión salga gratis»; las plataformas ganan con «los contenidos que más indignación provocan»."),
    ],
    trueFalse: [
      vf("El autor da por demostrado que identificar a los usuarios acabaría con los insultos.", false, "El razonamiento «parece impecable», pero «la cuestión dista de ser tan sencilla»."),
      vf("Según el texto, también se insulta con nombre y apellidos.", true, "«No son pocos los insultos que se profieren ya a cara descubierta, con nombre, apellidos y fotografía»."),
      vf("El anonimato puede proteger a quien denuncia abusos.", true, "«También ampara a quien denuncia irregularidades en su empresa»."),
      vf("La solución que defiende el autor es un registro obligatorio de todos los usuarios.", false, "Lo presenta como una objeción posible y señala su riesgo; él propone exigir responsabilidad a las plataformas."),
    ],
    glossary: [
      ["acoso", "persecución o molestia continua contra una persona"],
      ["dar la cara", "responder personalmente de los propios actos"],
      ["ampararse en algo", "usarlo como protección"],
      ["proferir", "decir en voz alta insultos o amenazas"],
      ["gotera", "agua que cae del techo por una grieta"],
      ["filtración", "salida de información que debía ser secreta"],
    ],
    talk: ["¿Usas tu nombre real en las redes sociales? ¿Por qué?", "¿Te convence la comparación entre la plaza digital y la plaza física?", "¿Quién debería responder de los insultos en línea: el autor, la plataforma o ambos?"],
    write: "Escribe un ensayo de 220–250 palabras sobre este tema: «¿Deben las redes sociales exigir la identidad real de sus usuarios?». Presenta la postura contraria a la tuya, refútala y concluye. Usa «si bien», «de ahí que» y «por más que».",
  },
];

export const LECTURA_LEVELS: LecturaLevel[] = ["A1", "A2", "B1", "B2", "C1"];
export const lecturasForLevel = (level: string) => lecturas.filter((text) => text.level === level);
/** Words of the text itself, without headings added by the page. */
export const lecturaWords = (text: Lectura) => text.paragraphs.join(" ").split(/\s+/).filter(Boolean).length;
export const lecturaLevelPath = (level: string) => `${LECTURA_PATH}/${level.toLowerCase()}`;
export const lecturaPath = (text: Lectura) => `${lecturaLevelPath(text.level)}#${text.slug}`;
/** Shortest and longest text of a level, rounded to tens: the range a teacher reads in the title and the table. */
export function lecturaRange(level: string): [number, number] {
  const counts = lecturasForLevel(level).map(lecturaWords);
  return [Math.floor(Math.min(...counts) / 10) * 10, Math.ceil(Math.max(...counts) / 10) * 10];
}
export const lecturaQuestionCount = (texts: Lectura[]) => texts.reduce((sum, text) => sum + text.questions.length + text.trueFalse.length, 0);

/* ---------------------------------------------------------------- Pages */
type Faq = { question: string; answer: string };
export type LecturaLevelPage = {
  level: LecturaLevel;
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  /** Literal answer under the H1, under 40 words. */
  answer: string;
  /** What a student of the level can read, after the MCER descriptors, in a teacher's words. */
  reads: string;
  /** Grammar and vocabulary the four texts stay within. */
  grammar: string;
  /** One piece of advice to use the texts of this level in class. */
  tip: string;
  /** Class time of one text with its questions and the conversation. */
  minutes: string;
  texts: Lectura[];
  faq: Faq[];
};

const levelCopy: Record<LecturaLevel, { summary: string; reads: string; grammar: string; tip: string; minutes: string }> = {
  A1: {
    summary: "un perfil personal, una rutina diaria, un anuncio de piso y un chat",
    reads: "En A1 el alumno entiende textos muy breves y sencillos si puede releerlos: nombres, palabras conocidas y frases básicas de perfiles, anuncios, mensajes y carteles.",
    grammar: "Solo presente de indicativo, frases cortas y vocabulario de la vida diaria: la familia, la casa, las horas y la ciudad.",
    tip: "Antes de leer, trabaja el título y dos palabras del vocabulario. Deja releer el texto las veces que haga falta: en A1 la relectura es parte de la tarea.",
    minutes: "15 a 20 minutos",
  },
  A2: {
    summary: "un correo de viaje, una entrada de blog, tres reseñas y un aviso a los vecinos",
    reads: "En A2 el alumno entiende textos breves sobre asuntos cotidianos y encuentra información concreta en correos personales, reseñas, avisos y anuncios.",
    grammar: "Pretérito indefinido, imperfecto y perfecto, ir a + infinitivo, comparaciones y expresiones de obligación como hay que o no se puede.",
    tip: "Pide primero una lectura rápida para responder una sola pregunta general (¿quién escribe y para qué?) y después la lectura detallada con las preguntas.",
    minutes: "15 a 20 minutos",
  },
  B1: {
    summary: "un testimonio, una carta de reclamación, un foro de opiniones y un artículo con consejos",
    reads: "En B1 el alumno entiende textos claros sobre temas habituales o de su interés, como cartas, foros y artículos sencillos, e identifica la idea principal, los detalles y las opiniones.",
    grammar: "Contraste de pasados, futuro, condicional y presente de subjuntivo para opinar, pedir y recomendar.",
    tip: "Después de las preguntas, pide que cada alumno subraye en el texto la frase que justifica su respuesta: es la destreza que más se exige en los exámenes.",
    minutes: "20 a 25 minutos",
  },
  B2: {
    summary: "un artículo de opinión, una carta al director, un reportaje y una entrevista",
    reads: "En B2 el alumno lee con bastante autonomía artículos y reportajes sobre problemas actuales en los que el autor adopta una postura, y distingue hechos, opiniones y matices.",
    grammar: "Imperfecto y pluscuamperfecto de subjuntivo, condicionales irreales, estilo indirecto y conectores argumentativos.",
    tip: "Trabaja la postura del autor: pide que los alumnos separen en dos columnas los argumentos a favor y en contra antes de dar su opinión.",
    minutes: "20 a 25 minutos",
  },
  C1: {
    summary: "una columna irónica, un texto divulgativo, un relato breve y un ensayo argumentativo",
    reads: "En C1 el alumno entiende textos largos y complejos, literarios o de opinión, y aprecia las diferencias de estilo, la ironía y lo que el autor da a entender sin decirlo.",
    grammar: "Léxico culto, ironía, implícitos y conectores de registro elevado como si bien, de ahí que o por más que.",
    tip: "Las preguntas de C1 piden inferir. Pide siempre la prueba: ¿qué palabra o qué frase del texto te permite afirmarlo?",
    minutes: "25 a 30 minutos",
  },
};

const inWords = (n: number) => ["cero", "un", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez"][n] ?? String(n);
const capital = (text: string) => `${text.charAt(0).toUpperCase()}${text.slice(1)}`;
/** The free booklet with the twenty texts (app/descargas/data.ts) and its cover, which the reading pages share. */
export const lecturaBookletPath = "/descargas/comprension-lectora-textos-con-preguntas";
export const LECTURA_OG = "/descargas/og-lectura.jpg";

export const lecturaLevelPages: LecturaLevelPage[] = LECTURA_LEVELS.map((level) => {
  const texts = lecturasForLevel(level);
  const [min, max] = lecturaRange(level);
  const copy = levelCopy[level];
  const perText = texts[0].questions.length + texts[0].trueFalse.length;
  return {
    level,
    slug: level.toLowerCase(),
    path: lecturaLevelPath(level),
    title: `Comprensión lectora ${level} en español: ${texts.length} textos con preguntas (PDF)`,
    description: `${texts.length} textos de español ${level} para extranjeros, de ${min} a ${max} palabras, con preguntas de opción múltiple, verdadero o falso, vocabulario y soluciones. Gratis y en PDF.`,
    h1: `Comprensión lectora ${level}: ${texts.length} textos en español con preguntas y soluciones`,
    answer: `${capital(inWords(texts.length))} textos de español ${level}, de ${min} a ${max} palabras: ${copy.summary}. Cada uno trae ${inWords(perText)} preguntas de comprensión, vocabulario y soluciones.`,
    reads: copy.reads,
    grammar: copy.grammar,
    tip: copy.tip,
    minutes: copy.minutes,
    texts,
    faq: [
      { question: `¿Los textos de comprensión lectora ${level} traen soluciones?`, answer: "Sí. Cada pregunta tiene su solución en la página, con la frase del texto que la justifica, y el cuadernillo en PDF trae las soluciones de todos los textos al final." },
      { question: `¿Puedo descargar los textos de ${level} en PDF?`, answer: `Sí. El cuadernillo en PDF reúne los ${lecturas.length} textos de ${LECTURA_LEVELS[0]} a ${LECTURA_LEVELS[LECTURA_LEVELS.length - 1]}, con una hoja para el alumno por texto y las soluciones aparte. Es gratis: se descarga al dejar tu email.` },
      { question: `¿Qué dificultad tienen los textos de ${level}?`, answer: `Tienen de ${min} a ${max} palabras. ${copy.grammar}` },
      { question: "¿Cuánto dura la actividad con cada texto?", answer: `De ${copy.minutes}: el título y el vocabulario, la lectura en silencio, las preguntas, la corrección y cinco minutos de conversación. La tarea de escritura puede quedar para casa.` },
      { question: "¿Son textos auténticos o adaptados?", answer: "Son textos originales, escritos por SpanishCue para cada nivel con formatos reales: correos, anuncios, reseñas, cartas, artículos o relatos. Puedes copiarlos y adaptarlos para tus clases citando a SpanishCue." },
    ],
  };
});
export const lecturaLevelBySlug = new Map(lecturaLevelPages.map((page) => [page.slug, page]));

const allWords = lecturas.map(lecturaWords);
const first = LECTURA_LEVELS[0];
const last = LECTURA_LEVELS[LECTURA_LEVELS.length - 1];
export const lecturaHub = {
  path: LECTURA_PATH,
  title: `Comprensión lectora ELE: ${lecturas.length} textos por nivel con preguntas (${first}–${last})`,
  description: `Textos en español para extranjeros por nivel, de ${first} a ${last}: ${lecturas.length} lecturas originales con preguntas de comprensión, vocabulario y soluciones. Gratis y en PDF.`,
  h1: `Comprensión lectora en español: ${lecturas.length} textos por nivel con preguntas y soluciones`,
  answer: `${capital(inWords(lecturas.length / LECTURA_LEVELS.length))} textos originales por nivel, de ${first} a ${last}, de ${Math.floor(Math.min(...allWords) / 10) * 10} a ${Math.ceil(Math.max(...allWords) / 10) * 10} palabras. Cada uno trae preguntas de opción múltiple, verdadero o falso, vocabulario, conversación y soluciones. Gratis, en la web y en PDF.`,
  faq: [
    { question: "¿Los textos de comprensión lectora son gratis?", answer: `Sí. Los ${lecturas.length} textos se leen y se corrigen gratis en la web, y el cuadernillo en PDF con todos ellos también es gratis: se descarga al dejar tu email.` },
    { question: "¿Las preguntas tienen soluciones?", answer: `Sí. Las ${lecturaQuestionCount(lecturas)} preguntas tienen su solución, y cada una indica la frase del texto que la justifica. En el PDF las soluciones van al final, para fotocopiar las hojas sin ellas.` },
    { question: "¿Qué nivel elijo para mi alumno?", answer: "El que ya domina o el inmediatamente superior. Si entiende el texto sin diccionario, pero necesita releer para responder dos o tres preguntas, el nivel es el adecuado. Si no falla ninguna, sube un nivel." },
    { question: "¿Sirven para preparar el DELE o el SIELE?", answer: "Sirven para practicar la destreza: las preguntas de opción múltiple con tres opciones y la búsqueda de la frase que justifica la respuesta se parecen a las tareas de comprensión de lectura de esos exámenes. No son modelos de examen oficiales." },
    { question: "¿Puedo usar los textos en clases en línea?", answer: "Sí. Comparte la pantalla con la página del nivel: el alumno lee, pulsa la opción que cree correcta y ve al momento si acierta y por qué. Las soluciones de verdadero o falso se abren con un clic." },
  ] satisfies Faq[],
};
