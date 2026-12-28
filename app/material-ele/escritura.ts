import { MATERIAL_ELE_PATH } from "./data";

/**
 * Expresión escrita por nivel (2026-12-28). Teachers search «expresión escrita A2 ELE», «expresión escrita español
 * B1» or «redacción español A2 pdf» (Google autocomplete, 28/12: 27 suggestions for three searches, more than the
 * dictations) and the site had reading, listening and dictation by level, but nothing to write. Thirty writing tasks,
 * six per level from A1 to C1. Each one is a sheet a student can be handed: the situation, what the text must
 * include, phrases to lean on, an original model text of the length the task asks for and what to look at when
 * revising. One URL per level owns the intent; the hub lists them and holds the rubric and the correction code.
 *
 * Rules of the texts: A1 models are present tense only; every model fits the band of its level and is longer than
 * any model of the level before; people, works, places and figures are invented (nothing reads as a real statistic
 * or a real review); the task speaks to the student in «tú»; formal letters use «usted»; nothing addresses a class
 * in «vosotros». The tasks practise the usual text types of each level; they are not exam papers.
 */
export const ESCRITURA_PATH = `${MATERIAL_ELE_PATH}/expresion-escrita`;
/** Production day of the family (UTC), for the visible date line, the WebPage schema, the sitemap and the feed. */
export const escrituraPublished = "2026-12-28";

export type EscrituraLevel = "A1" | "A2" | "B1" | "B2" | "C1";
export type TareaEscrita = {
  /** Anchor of the task on its level page. */
  slug: string;
  level: EscrituraLevel;
  title: string;
  /** Kind of text, as a teacher names it: postal, correo formal, reseña, informe… */
  kind: string;
  /** What the student does with the language, and the grammar that carries it. */
  practises: string;
  /** Who writes, to whom and why: what the student reads first. */
  situation: string;
  /** What the text must include, in the order a student would write it. */
  points: string[];
  /** Figures the text must use, when the task is a report. */
  data?: string[];
  /** Phrases to lean on: [what they are for, the phrases]. */
  useful: [string, string][];
  /** The model text, one string per paragraph; greeting, sign-off and signature are paragraphs. «# » opens a heading. */
  model: string[];
  /** What to look at when revising this text, for the student before handing it in and for the teacher after. */
  check: string[];
};

export const tareasEscritas: TareaEscrita[] = [
  /* ------------------------------------------------------------------ A1 */
  {
    slug: "me-presento",
    level: "A1",
    title: "Me presento",
    kind: "Mensaje de presentación",
    practises: "dar datos personales con ser, tener, vivir y hablar, y unir frases con y, pero y porque",
    situation: "Empiezas un curso de español y el profesor crea un grupo de mensajes para la clase. Escribe un mensaje para presentarte a tus compañeros.",
    points: ["Saluda y di cómo te llamas", "Di de dónde eres y dónde vives", "Di a qué te dedicas y qué idiomas hablas", "Cuenta qué te gusta hacer"],
    useful: [
      ["Para saludar", "Hola a todos · Buenos días"],
      ["Para dar datos", "Me llamo… · Soy de… · Vivo en… · Tengo… años"],
      ["Para despedirte", "Hasta mañana · Nos vemos en clase"],
    ],
    model: ["Hola a todos. Me llamo Sofía y soy de Brasil, pero ahora vivo en Valencia. Tengo treinta años y soy arquitecta. Hablo portugués e inglés, y estudio español porque trabajo aquí. Me gusta cocinar y pasear por la playa. ¡Nos vemos en clase!"],
    check: ["El saludo y la despedida", "Ser para el país y la profesión, tener para la edad: «tengo treinta años»", "Mayúscula en nombres, países y ciudades; minúscula en los idiomas"],
  },
  {
    slug: "una-postal-desde-la-costa",
    level: "A1",
    title: "Una postal desde la costa",
    kind: "Postal",
    practises: "decir dónde estás y qué haces con estar, hay y hace, y con el presente de las rutinas",
    situation: "Estás de vacaciones en una ciudad de la costa. Escribe una postal a un amigo o a una amiga.",
    points: ["Di dónde estás y con quién", "Cuenta qué tiempo hace", "Explica qué haces por la mañana y por la tarde", "Despídete"],
    useful: [
      ["Para empezar", "Querido Pablo: · Querida Marta: · Hola, Luis:"],
      ["Para hablar del tiempo", "Hace sol · Hace calor · Llueve un poco"],
      ["Para despedirte", "Un abrazo, · Un beso, · Hasta pronto,"],
    ],
    model: [
      "Querida Elena:",
      "Estoy en Cádiz con mi hermano. Hace sol y mucho calor. Por la mañana vamos a la playa y por la tarde paseamos por el centro. La ciudad es pequeña y muy bonita, y hay muchos bares con pescado fresco. Volvemos el domingo.",
      "Un abrazo,",
      "Dani",
    ],
    check: ["Dos puntos después del saludo y coma después de la despedida", "Estar para el lugar, hace para el tiempo y hay para lo que existe", "«Por la mañana» y «por la tarde», sin «en»"],
  },
  {
    slug: "quedamos-el-sabado",
    level: "A1",
    title: "¿Quedamos el sábado?",
    kind: "Mensaje a una amiga",
    practises: "proponer un plan con querer y poder, y dar el día, la hora y el lugar",
    situation: "El sábado quieres ir al cine con una amiga. Escríbele un mensaje para invitarla.",
    points: ["Saluda y pregunta cómo está", "Propón el plan: qué, qué día y a qué hora", "Propón un lugar para quedar", "Termina con una pregunta"],
    useful: [
      ["Para proponer", "¿Quieres venir? · ¿Vamos a…? · ¿Quedamos a las…?"],
      ["Para dar la hora y el lugar", "a las siete · el sábado por la tarde · en la puerta del cine"],
      ["Para terminar", "¿Puedes? · ¿Qué te parece? · Escríbeme"],
    ],
    model: ["¡Hola, Carla! ¿Qué tal estás? El sábado por la tarde quiero ir al cine. Hay una película española muy divertida. ¿Quieres venir conmigo? Empieza a las siete y media. Podemos quedar a las siete en la puerta del cine. Después, si quieres, cenamos una pizza. ¿Puedes? ¡Un beso!"],
    check: ["Los signos de apertura ¿ y ¡", "Querer y poder con infinitivo: «quiero ir», «podemos quedar»", "El día con «el» y la hora con «a las»: «el sábado a las siete»"],
  },
  {
    slug: "mi-mejor-amigo",
    level: "A1",
    title: "Mi mejor amigo",
    kind: "Descripción de una persona",
    practises: "describir el físico y el carácter con ser, tener y llevar, y hablar de gustos con gustar",
    situation: "En la clase de español cada alumno describe a una persona importante de su vida. Escribe un texto sobre tu mejor amigo o tu mejor amiga.",
    points: ["Di cómo se llama, cuántos años tiene y a qué se dedica", "Describe su físico", "Describe su carácter", "Cuenta qué le gusta hacer"],
    useful: [
      ["Para el físico", "Es alto, baja, moreno, rubia · Tiene el pelo corto, los ojos verdes · Lleva gafas"],
      ["Para el carácter", "Es simpático, tranquila, divertido, trabajadora"],
      ["Para los gustos", "Le gusta el fútbol · Le gustan los perros · Le encanta bailar"],
    ],
    model: ["Mi mejor amigo se llama Mateo. Tiene veintiséis años y es cocinero. Es alto y moreno, tiene los ojos verdes y lleva gafas. Es muy simpático y un poco tímido. Le gusta el cine y le encantan los perros. Los domingos jugamos al tenis en el parque."],
    check: ["Ser para el físico y el carácter; tener para la edad, el pelo y los ojos", "La concordancia del adjetivo: alto, alta; simpáticos, simpáticas", "«Le gusta» con un nombre en singular o un verbo, «le gustan» con un plural"],
  },
  {
    slug: "una-nota-en-la-nevera",
    level: "A1",
    title: "Una nota en la nevera",
    kind: "Nota",
    practises: "dejar un recado con tener que e ir a, pedir algo con ¿puedes…? y situar con estar",
    situation: "Compartes piso con Lucas. Hoy sales pronto y vuelves tarde. Escribe la nota que le dejas en la nevera antes de salir.",
    points: ["Di qué haces hoy y a qué hora vuelves", "Pídele dos o tres cosas del supermercado", "Añade una información útil sobre la casa", "Da las gracias y despídete"],
    useful: [
      ["Para contar tus planes", "Hoy tengo que… · Voy a… · Vuelvo a las…"],
      ["Para pedir algo", "¿Puedes comprar…? · Por favor, …"],
      ["Para despedirte", "¡Gracias! · Hasta luego, · Nos vemos esta noche"],
    ],
    model: [
      "Lucas:",
      "Hoy tengo que trabajar hasta tarde y después voy a cenar con mi hermana. Vuelvo a las once. ¿Puedes comprar pan, leche y huevos, por favor? El dinero está en la mesa de la cocina. El técnico de internet viene a las cinco.",
      "¡Gracias! Hasta luego,",
      "Irene",
    ],
    check: ["Tener que e ir a con infinitivo: «tengo que trabajar», «voy a cenar»", "La pregunta con ¿Puedes…? y «por favor»", "Estar para decir dónde están las cosas"],
  },
  {
    slug: "se-alquila-habitacion",
    level: "A1",
    title: "Se alquila habitación",
    kind: "Anuncio",
    practises: "describir una casa con hay, tener y ser, y dar un precio y un contacto",
    situation: "En tu piso hay una habitación libre y buscas a otra persona para compartirlo. Escribe un anuncio para el tablón de tu escuela de idiomas.",
    points: ["Di dónde está el piso", "Describe la habitación y el piso", "Di el precio y qué incluye", "Explica con quién hay que hablar"],
    useful: [
      ["Para describir", "Es grande, luminosa, tranquila · Tiene… · Hay…"],
      ["Para situar", "Está cerca de… · a diez minutos de… · en el centro"],
      ["Para el precio y el contacto", "… euros al mes · con internet · Pregunta por…"],
    ],
    model: [
      "# Se alquila habitación",
      "Piso céntrico, a cinco minutos del metro. La habitación es grande y tiene una cama, un armario y una mesa. En el piso hay dos baños y un salón con balcón.",
      "Precio: 350 euros al mes, con internet.",
      "Pregunta por Nuria en la secretaría.",
    ],
    check: ["Hay para lo que existe en el piso, tiene para lo que incluye la habitación", "El precio con su número y «al mes»", "Frases cortas y claras: un anuncio no lleva saludo ni despedida"],
  },

  /* ------------------------------------------------------------------ A2 */
  {
    slug: "mi-nueva-ciudad",
    level: "A2",
    title: "Mi nueva ciudad",
    kind: "Correo a un amigo",
    practises: "contar novedades con el pretérito perfecto, describir un lugar y comparar con más… que",
    situation: "Hace un mes te mudaste a otra ciudad por trabajo. Escribe un correo a un amigo para contarle cómo te va.",
    points: ["Saluda y di dónde vives ahora", "Describe tu casa o tu barrio", "Cuenta dos cosas que has hecho este mes", "Invítalo a visitarte"],
    useful: [
      ["Para contar novedades", "Ya he encontrado… · Todavía no he… · Este mes he…"],
      ["Para describir", "Es más tranquilo que… · Hay muchos… · Está cerca de…"],
      ["Para invitar", "¿Por qué no vienes…? · Tienes que venir a verme"],
    ],
    model: [
      "Hola, Marcos:",
      "¿Qué tal todo? Yo ya vivo en Zaragoza. He encontrado un piso pequeño cerca del río. El barrio es más tranquilo que el de antes y hay un mercado muy bueno al lado de casa. Este mes he conocido a mis compañeros de trabajo y he empezado un curso de cerámica. Todavía no he visitado los pueblos de la montaña. ¿Por qué no vienes un fin de semana y vamos juntos?",
      "Un abrazo,",
      "Julia",
    ],
    check: ["El pretérito perfecto con haber y participio: «he encontrado», «he conocido»", "«Ya» y «todavía no» con el perfecto", "La comparación: «más tranquilo que»"],
  },
  {
    slug: "un-viaje-inolvidable",
    level: "A2",
    title: "Un viaje inolvidable",
    kind: "Relato de un viaje",
    practises: "contar un viaje con el pretérito indefinido y ordenar los hechos con primero, después y al día siguiente",
    situation: "La revista de tu escuela publica textos de los alumnos sobre sus viajes. Escribe el tuyo.",
    points: ["Di adónde fuiste, cuándo y con quién", "Cuenta qué hiciste, en orden", "Explica qué fue lo mejor", "Termina con una frase sobre cómo volviste o qué quieres hacer ahora"],
    useful: [
      ["Para situar", "El verano pasado · Hace dos años · En agosto"],
      ["Para ordenar", "Primero… · Después… · Al día siguiente… · Al final…"],
      ["Para valorar", "Fue increíble · Lo pasamos muy bien · Lo mejor fue…"],
    ],
    model: ["El verano pasado fui a Perú con dos amigas. Primero estuvimos tres días en Lima, donde probamos el ceviche y visitamos el centro histórico. Después viajamos en avión hasta Cuzco y en tren hasta Aguas Calientes. Al día siguiente nos levantamos a las cuatro para ver Machu Picchu al amanecer. Hizo frío, pero fue increíble. Lo mejor del viaje fue la gente: todos nos ayudaron mucho. Volví cansada y feliz. Quiero volver pronto."],
    check: ["Las formas irregulares: fui, estuvimos, hizo, fue", "Un marcador de orden al principio de cada parte del viaje", "La tilde del indefinido en «yo» y en «él, ella»: volví, llegó"],
  },
  {
    slug: "gracias-por-la-invitacion",
    level: "A2",
    title: "Gracias por la invitación",
    kind: "Respuesta a una invitación",
    practises: "rechazar una invitación con amabilidad, dar una excusa con es que y tener que, y proponer otro plan",
    situation: "Tu compañera Paula te ha invitado a su fiesta de cumpleaños el viernes por la noche, pero ese día no puedes ir. Respóndele.",
    points: ["Da las gracias por la invitación", "Explica por qué no puedes ir", "Propón otro día para celebrarlo", "Felicítala"],
    useful: [
      ["Para agradecer", "Muchas gracias por invitarme · Me gustaría mucho ir, pero…"],
      ["Para dar una excusa", "Lo siento mucho · Es que tengo que… · No voy a poder"],
      ["Para proponer", "¿Qué tal si…? · ¿Te va bien el…? · Te invito a…"],
    ],
    model: [
      "Hola, Paula:",
      "Muchas gracias por invitarme a tu fiesta. Me gustaría mucho ir, pero el viernes no voy a poder: es que tengo que trabajar hasta las once porque una compañera está enferma. ¡Qué pena! ¿Qué tal si quedamos el domingo? Te invito a comer en el restaurante mexicano que te gusta tanto y así lo celebramos las dos. Ya tengo tu regalo. ¡Feliz cumpleaños y pásalo muy bien el viernes!",
      "Un beso,",
      "Andrea",
    ],
    check: ["El orden: primero las gracias, después el «no» y la excusa", "La excusa con «es que» y «tener que»", "La propuesta con ¿Qué tal si…? y un día concreto"],
  },
  {
    slug: "cuando-tenia-diez-anos",
    level: "A2",
    title: "Cuando tenía diez años",
    kind: "Descripción en pasado",
    practises: "describir cómo era la vida antes con el pretérito imperfecto y compararla con la de ahora",
    situation: "En clase se habla de la infancia. Escribe un texto sobre tu vida cuando tenías diez años.",
    points: ["Di dónde vivías y con quién", "Describe cómo era un día normal", "Cuenta qué te gustaba y qué no", "Compara con tu vida de ahora"],
    useful: [
      ["Para hablar de costumbres", "Todos los días… · Siempre… · Por las tardes… · Los veranos…"],
      ["Para describir", "Mi casa era… · Tenía… · Había…"],
      ["Para comparar", "Ahora… · Ya no… · Todavía…"],
    ],
    model: ["Cuando tenía diez años, vivía con mis padres y mi abuela en un pueblo pequeño. Nuestra casa era vieja y tenía un patio con un limonero. Todos los días iba al colegio en bicicleta y por las tardes jugaba en la plaza con mis primos. Me encantaba dibujar y odiaba la sopa. Los veranos eran largos y siempre íbamos al río. Ahora vivo en una ciudad grande y ya no tengo tanto tiempo libre, pero todavía dibujo."],
    check: ["El imperfecto en -aba y en -ía, con tilde en la í", "Los tres irregulares: era, iba, veía", "El contraste entre antes y ahora con «ya no» y «todavía»"],
  },
  {
    slug: "una-resena-del-restaurante",
    level: "A2",
    title: "Una reseña del restaurante",
    kind: "Reseña en internet",
    practises: "valorar un lugar con estar, parecer y lo mejor, contar qué pasó y recomendar",
    situation: "El sábado cenaste en un restaurante nuevo de tu barrio. Escribe una reseña en la página del restaurante.",
    points: ["Di cuándo fuiste y con quién", "Describe el local y cuenta qué comiste", "Valora la comida, el servicio y el precio", "Di si lo recomiendas y para qué"],
    useful: [
      ["Para describir", "El local es… · La carta tiene… · Los camareros son…"],
      ["Para valorar", "Estaba muy rico · Me pareció caro · Lo mejor fue… · Lo peor fue…"],
      ["Para recomendar", "Lo recomiendo para… · Es mejor reservar · Voy a volver"],
    ],
    model: ["Fui el sábado por la noche con tres amigos. El local es pequeño y muy agradable, con música tranquila. Pedimos croquetas, pescado al horno y tarta de queso. Todo estaba muy rico, sobre todo el pescado. Los camareros fueron amables, pero tardaron bastante en traer los platos. El precio me pareció normal: pagamos veinte euros cada uno. Lo recomiendo para una cena sin prisa con amigos. Es mejor reservar mesa. Voy a volver pronto."],
    check: ["«Estaba» para valorar la comida, «fueron» para lo que hicieron los camareros", "«Me pareció» con un adjetivo", "Una recomendación al final, con «para»"],
  },
  {
    slug: "planes-para-el-verano",
    level: "A2",
    title: "Planes para el verano",
    kind: "Mensaje con planes",
    practises: "hablar de planes con ir a, pensar y querer, y proponer con ¿te gustaría…? y podemos",
    situation: "En agosto tienes dos semanas de vacaciones. Escribe un mensaje a un amigo que vive en otra ciudad para contarle tus planes y proponerle un viaje.",
    points: ["Di cuándo tienes vacaciones", "Cuenta qué vas a hacer la primera semana", "Propón un viaje juntos para la segunda", "Pide una respuesta"],
    useful: [
      ["Para hablar de planes", "Voy a… · Pienso… · Quiero…"],
      ["Para proponer", "¿Te gustaría…? · ¿Por qué no…? · Podemos…"],
      ["Para pedir una respuesta", "Dime algo pronto · ¿Qué te parece? · Contesta cuando puedas"],
    ],
    model: ["¡Hola, Sergio! Ya tengo vacaciones: del uno al quince de agosto. La primera semana voy a quedarme en casa porque quiero descansar y pintar mi habitación. La segunda semana pienso ir al norte. ¿Te gustaría venir conmigo? Podemos alquilar un coche y recorrer la costa: voy a buscar un hotel barato cerca de la playa. También quiero subir a la montaña un día. Tú conoces bien la zona, ¿no? Dime algo pronto para reservar. ¡Un abrazo!"],
    check: ["Ir a con infinitivo para los planes: «voy a quedarme», «voy a buscar»", "Las fechas: «del uno al quince de agosto»", "La propuesta y la petición de respuesta al final"],
  },

  /* ------------------------------------------------------------------ B1 */
  {
    slug: "un-pedido-que-llego-mal",
    level: "B1",
    title: "Un pedido que llegó mal",
    kind: "Correo de reclamación",
    practises: "exponer un problema en orden, sacar la consecuencia con por lo tanto y pedir una solución con les ruego que y el subjuntivo, en registro formal",
    situation: "Hace dos semanas compraste unos auriculares en una tienda de internet. Llegaron tarde y uno de los dos no funciona. Escribe un correo al servicio de atención al cliente.",
    points: ["Di qué compraste y cuándo", "Explica los dos problemas", "Pide una solución concreta", "Despídete de manera formal"],
    useful: [
      ["Para empezar", "Estimados señores: · Les escribo para… · Me pongo en contacto con ustedes porque…"],
      ["Para reclamar", "Según la confirmación, … · Por lo tanto, … · Les ruego que…"],
      ["Para despedirte", "Quedo a la espera de su respuesta. · Atentamente, · Un saludo,"],
    ],
    model: [
      "Estimados señores:",
      "Les escribo para presentar una reclamación por mi pedido número 4582. El día 3 de marzo compré en su página unos auriculares inalámbricos. Según la confirmación, el paquete iba a llegar en tres días, pero tardó casi dos semanas. Además, al abrir la caja, comprobé que el auricular izquierdo no funciona: no se oye nada, aunque está cargado.",
      "Necesitaba los auriculares para un viaje de trabajo y tuve que comprar otros. Por lo tanto, les ruego que me devuelvan el dinero o que me envíen unos nuevos esta misma semana. Les adjunto la factura y una foto del producto.",
      "Quedo a la espera de su respuesta.",
      "Atentamente,",
      "Clara Ríos",
    ],
    check: ["Usted y ustedes de principio a fin, sin mezclarlos con tú", "El orden: qué compré, qué pasó, qué pido", "El subjuntivo después de «les ruego que»: devuelvan, envíen"],
  },
  {
    slug: "un-consejo-a-tiempo",
    level: "B1",
    title: "Un consejo a tiempo",
    kind: "Correo a un amigo",
    practises: "reaccionar a una noticia, aconsejar con te aconsejo que y el subjuntivo y con yo en tu lugar y el condicional, y animar",
    situation: "Tu amigo Dani te ha escrito: le han ofrecido un trabajo mejor pagado en otro país, pero no sabe si aceptarlo porque no habla el idioma y no quiere dejar a su familia. Respóndele.",
    points: ["Reacciona a la noticia", "Ofrécele dos consejos", "Cuenta una experiencia tuya o de alguien que conoces", "Anímalo y ofrece tu ayuda"],
    useful: [
      ["Para reaccionar", "¡Qué buena noticia! · Entiendo que estés nervioso · Es normal que dudes"],
      ["Para aconsejar", "Te aconsejo que… · Yo en tu lugar… · Lo mejor es que… · ¿Por qué no…?"],
      ["Para animar", "Seguro que todo va a salir bien · Cuenta conmigo · Ya me contarás"],
    ],
    model: [
      "Hola, Dani:",
      "¡Qué buena noticia! Entiendo que estés nervioso, porque es una decisión importante, pero creo que es una gran oportunidad.",
      "Yo en tu lugar pediría unos días para pensarlo y hablaría con tu familia con calma. También te aconsejo que empieces ya un curso del idioma: con dos o tres meses de clases todo será más fácil. Mi prima se fue a Alemania sin saber alemán y al principio lo pasó mal, pero hoy dice que fue la mejor decisión de su vida.",
      "Además, no es para siempre: si no te gusta, puedes volver. Seguro que todo va a salir bien. Cuenta conmigo para lo que necesites.",
      "Un abrazo,",
      "Leo",
    ],
    check: ["El subjuntivo después de «te aconsejo que» y «entiendo que»", "El condicional después de «yo en tu lugar»", "El tono de un amigo: reacciona, aconseja y anima, en ese orden"],
  },
  {
    slug: "perdidos-en-la-montana",
    level: "B1",
    title: "Perdidos en la montaña",
    kind: "Entrada de blog",
    practises: "contar una anécdota combinando imperfecto, indefinido y pluscuamperfecto, con marcadores como de repente, entonces y al final",
    situation: "Tienes un blog de viajes. Escribe una entrada sobre algo inesperado que te pasó en una excursión.",
    points: ["Sitúa la historia: dónde, cuándo y con quién", "Cuenta qué pasó de repente", "Explica cómo se resolvió", "Termina con lo que aprendiste"],
    useful: [
      ["Para situar", "Hace dos veranos… · Aquel día… · Hacía un día perfecto…"],
      ["Para avanzar", "De repente… · Entonces… · Al cabo de una hora…"],
      ["Para cerrar", "Al final… · Menos mal que… · Desde entonces…"],
    ],
    model: ["Hace dos veranos fui de excursión a los Pirineos con mi hermano. Hacía un día perfecto y el camino parecía fácil, así que no llevábamos mapa: lo habíamos dejado en el coche. Después de comer, de repente bajó la niebla y dejamos de ver las señales. Caminamos una hora sin saber adónde íbamos y mi hermano empezó a ponerse nervioso. Entonces oímos unos cencerros: era un pastor con sus ovejas. El hombre, muy tranquilo, nos acompañó hasta un refugio y nos invitó a un café caliente. Al final llegamos al coche de noche, cansados pero contentos. Desde entonces, nunca salgo a la montaña sin mapa ni linterna."],
    check: ["Imperfecto para la escena, indefinido para los hechos", "El pluscuamperfecto para lo que pasó antes: «lo habíamos dejado»", "Los marcadores que hacen avanzar el relato"],
  },
  {
    slug: "trabajar-desde-casa",
    level: "B1",
    title: "¿Trabajar desde casa?",
    kind: "Opinión en un foro",
    practises: "dar una opinión con creo que y no creo que, apoyarla en dos razones y reconocer la postura contraria con es verdad que y aunque",
    situation: "En un foro sobre trabajo, alguien pregunta: «¿Es mejor trabajar desde casa o en la oficina?». Escribe tu respuesta.",
    points: ["Da tu opinión con claridad", "Explica dos razones", "Reconoce una ventaja de la otra opción", "Termina con una conclusión o una pregunta"],
    useful: [
      ["Para opinar", "En mi opinión… · Creo que… · No creo que + subjuntivo"],
      ["Para dar razones", "En primer lugar… · Además… · Por eso…"],
      ["Para matizar", "Es verdad que… · Aunque… · Depende de…"],
    ],
    model: ["En mi opinión, lo mejor es combinar las dos cosas. Llevo tres años trabajando desde casa dos días por semana y creo que es el equilibrio perfecto. En primer lugar, en casa me concentro mejor, porque nadie me interrumpe. Además, no pierdo una hora y media en el metro, así que tengo más tiempo para mi familia. Es verdad que en la oficina es más fácil resolver dudas y conocer a los compañeros, y por eso no creo que trabajar siempre en casa sea una buena idea: al final te sientes solo. Aunque cada persona es diferente, pienso que las empresas deberían dejar elegir. ¿Ustedes qué prefieren?"],
    check: ["Indicativo con «creo que», subjuntivo con «no creo que»", "Un conector delante de cada razón", "La conclusión añade algo: no repite la primera frase"],
  },
  {
    slug: "trabajo-de-verano",
    level: "B1",
    title: "Trabajo de verano",
    kind: "Carta de presentación",
    practises: "presentarse para un puesto, resumir la experiencia con el pretérito perfecto e indicar la disponibilidad, en registro formal",
    situation: "Un hotel de la costa busca recepcionistas para julio y agosto. Pide idiomas y experiencia con el público. Escribe la carta de presentación que acompaña a tu currículum.",
    points: ["Di a qué puesto te presentas y dónde has visto el anuncio", "Resume tus estudios y tu experiencia", "Explica por qué eres una buena candidata o un buen candidato", "Indica tu disponibilidad y despídete"],
    useful: [
      ["Para empezar", "Estimada señora Vidal: · Me dirijo a usted para… · He visto su anuncio en…"],
      ["Para hablar de ti", "He trabajado como… · Tengo experiencia en… · Hablo… con fluidez"],
      ["Para cerrar", "Estoy disponible desde… · Me gustaría mucho… en una entrevista · Atentamente,"],
    ],
    model: [
      "Estimada señora Vidal:",
      "Me dirijo a usted para presentar mi candidatura al puesto de recepcionista que su hotel ha publicado en la página de empleo de la universidad.",
      "Estudio tercer curso de Turismo y hablo inglés y francés con fluidez. Durante los dos últimos veranos he trabajado como camarera en una cafetería del puerto, donde he aprendido a atender a clientes de muchos países y a resolver problemas con rapidez. Me considero una persona organizada, paciente y puntual.",
      "Estoy disponible desde el 20 de junio hasta el 10 de septiembre y no tengo problema en trabajar los fines de semana. Me gustaría mucho explicarle mi experiencia en una entrevista.",
      "Atentamente,",
      "Inés Moreno",
    ],
    check: ["El saludo con dos puntos y la despedida con coma, los dos formales", "El pretérito perfecto para la experiencia: «he trabajado», «he aprendido»", "Datos concretos: fechas, idiomas y puestos"],
  },
  {
    slug: "una-serie-para-recomendar",
    level: "B1",
    title: "Una serie para recomendar",
    kind: "Reseña",
    practises: "resumir un argumento en presente sin contar el final, valorar con lo que más me gustó y recomendar con el subjuntivo",
    situation: "La página de tu escuela tiene una sección de recomendaciones. Escribe la reseña de una serie o de una película que has visto hace poco.",
    points: ["Presenta la serie: título, género y país", "Resume de qué trata sin contar el final", "Di qué te gustó más y qué menos", "Recomiéndala y di a quién"],
    useful: [
      ["Para presentar", "Es una serie de… · Está ambientada en… · Trata de…"],
      ["Para valorar", "Lo que más me gustó fue… · Lo peor es que… · Vale la pena"],
      ["Para recomendar", "Te recomiendo que la veas si… · Es mejor que no… · No te la pierdas"],
    ],
    model: ["«Nadie baja en Lago Frío» es una serie de misterio argentina de ocho capítulos. Está ambientada en un pueblo de la Patagonia donde, una noche de invierno, desaparece el jefe de la estación de tren. Una periodista joven llega para investigar el caso y descubre que todos los vecinos esconden algo. Lo que más me gustó fue el ambiente: el frío, el silencio y unos paisajes impresionantes. Los actores son muy buenos y los diálogos suenan naturales. Lo peor es que los dos primeros capítulos son un poco lentos, pero vale la pena esperar. Te recomiendo que la veas si te gustan las historias de intriga sin violencia. Eso sí: es mejor que no leas nada antes, porque el final es una sorpresa."],
    check: ["El argumento en presente y sin el final", "«Lo que más me gustó fue» con un nombre", "El subjuntivo después de «te recomiendo que» y «es mejor que»"],
  },

  /* ------------------------------------------------------------------ B2 */
  {
    slug: "carta-al-director",
    level: "B2",
    title: "Carta al director",
    kind: "Carta al director",
    practises: "protestar por una decisión, argumentar con por un lado y por otro, y pedir medidas con sería conveniente que y el imperfecto de subjuntivo",
    situation: "El ayuntamiento de tu ciudad ha decidido cerrar la biblioteca de tu barrio por falta de presupuesto. Escribe una carta al director del periódico local para dar tu opinión.",
    points: ["Presenta el tema y tu relación con él", "Explica con dos argumentos por qué la decisión te parece un error", "Propón una alternativa", "Cierra con una petición"],
    useful: [
      ["Para presentar el tema", "Le escribo a propósito de… · Como vecina del barrio… · Me ha sorprendido que…"],
      ["Para argumentar", "No se trata solo de… · Por un lado… Por otro… · Resulta difícil de entender que…"],
      ["Para pedir medidas", "Sería conveniente que… · Pediría a los responsables que… · Confío en que…"],
    ],
    model: [
      "Señor director:",
      "Le escribo a propósito de la noticia publicada el lunes sobre el cierre de la biblioteca de San Roque. Como vecina del barrio desde hace veinte años, me ha sorprendido que el ayuntamiento haya tomado una decisión así sin consultar a nadie.",
      "No se trata solo de un edificio con libros. Por un lado, es el único lugar del barrio donde los estudiantes pueden preparar sus exámenes en silencio y con conexión gratuita. Por otro, muchas personas mayores van cada mañana a leer el periódico y, sobre todo, a no estar solas. Resulta difícil de entender que se hable de ahorro cuando el año pasado se gastó una cantidad mucho mayor en renovar la plaza del ayuntamiento.",
      "Si el problema es el presupuesto, sería conveniente que se estudiaran otras soluciones, como reducir el horario o pedir la colaboración de voluntarios. Pediría a los responsables que escucharan a los vecinos antes de cerrar la puerta.",
      "Atentamente,",
      "Marta Soler",
    ],
    check: ["La estructura: tema, argumentos, propuesta y cierre", "El imperfecto de subjuntivo después de «sería conveniente que» y «pediría que»", "Un tono firme y formal, sin insultos ni exclamaciones"],
  },
  {
    slug: "las-redes-sociales",
    level: "B2",
    title: "Las redes sociales, ¿nos acercan o nos alejan?",
    kind: "Artículo de opinión",
    practises: "defender una tesis con argumentos y ejemplos, conceder con si bien es cierto que y cerrar con una conclusión",
    situation: "La revista de tu escuela prepara un número sobre tecnología y pide artículos a los alumnos. Escribe el tuyo sobre las redes sociales y las relaciones personales.",
    points: ["Empieza con una escena, una pregunta o una observación", "Defiende tu postura con dos argumentos", "Reconoce un argumento contrario y respóndelo", "Termina con una conclusión clara"],
    useful: [
      ["Para introducir", "Basta con mirar… · Hoy en día… · Cada vez es más frecuente que…"],
      ["Para conceder y responder", "Si bien es cierto que… · Aunque…, no hay que olvidar que… · Sin embargo…"],
      ["Para concluir", "En definitiva… · En resumen… · Por todo ello…"],
    ],
    model: [
      "Basta con mirar a nuestro alrededor en el metro o en un restaurante para ver la misma escena: personas que están juntas, pero cada una con su teléfono. ¿De verdad estamos más conectados que nunca?",
      "En mi opinión, las redes sociales nos acercan a quienes están lejos y nos alejan de quienes tenemos al lado. Por una parte, sustituyen las conversaciones largas por mensajes rápidos y reacciones que no comprometen a nada. Por otra, nos acostumbran a mostrar solo la mejor versión de nuestra vida, lo que provoca comparaciones constantes y frustración.",
      "Si bien es cierto que gracias a ellas muchas familias separadas por la distancia se ven a diario, eso no debería hacernos olvidar que una videollamada no sustituye a un abrazo. Además, quien tiene mil contactos no tiene necesariamente un amigo a quien llamar a las tres de la mañana.",
      "En definitiva, el problema no es la herramienta, sino el uso que hacemos de ella. Si queremos que las redes nos acerquen, tendremos que aprender a dejarlas a un lado cuando alguien se sienta a nuestra mesa.",
    ],
    check: ["Una tesis clara, en una frase, en el segundo párrafo", "La concesión con «si bien es cierto que» y, después, la respuesta", "Una conclusión que añade una idea en lugar de repetir"],
  },
  {
    slug: "informe-de-una-encuesta",
    level: "B2",
    title: "Informe de una encuesta",
    kind: "Informe",
    practises: "presentar los resultados de una encuesta con cuantificadores, interpretarlos y recomendar en registro impersonal",
    situation: "La dirección de tu escuela ha hecho una encuesta sobre las actividades culturales que organiza. Escribe un informe breve con los resultados y dos propuestas.",
    points: ["Indica el objetivo del informe y de dónde salen los datos", "Presenta los resultados más importantes", "Interpreta qué significan", "Haz dos recomendaciones"],
    data: ["Respondieron 100 alumnos", "Intercambio de idiomas: participa el 62\u00a0%", "Ciclo de cine: asiste el 25\u00a0%", "Excursiones: ha ido el 13\u00a0%", "Motivos para no participar: el horario (48\u00a0%) y el precio de las excursiones (30\u00a0%)"],
    useful: [
      ["Para presentar", "El objetivo de este informe es… · Los datos proceden de…"],
      ["Para dar resultados", "La mayoría de… · Solo uno de cada cuatro… · Casi la mitad de…"],
      ["Para recomendar", "Se recomienda… · Convendría… · Sería aconsejable que…"],
    ],
    model: [
      "# Informe sobre las actividades culturales",
      "# Introducción",
      "El objetivo de este informe es presentar los resultados de la encuesta sobre las actividades culturales de la escuela y proponer algunas mejoras. Los datos proceden de un cuestionario que respondieron cien alumnos durante el mes de mayo.",
      "# Resultados",
      "La actividad con más éxito es el intercambio de idiomas, en el que participa la mayoría de los alumnos (62\u00a0%). En cambio, solo uno de cada cuatro asiste al ciclo de cine y apenas el 13\u00a0% ha ido a una excursión. Cuando se pregunta por qué no participan, casi la mitad de los encuestados menciona el horario, y un 30\u00a0% considera que las excursiones son demasiado caras.",
      "# Conclusiones y recomendaciones",
      "Los resultados indican que el interés existe, pero que las condiciones actuales dificultan la participación. Por ello, se recomienda trasladar el ciclo de cine a los viernes por la tarde, cuando no hay clases. Asimismo, sería aconsejable que la escuela organizara excursiones más cortas y económicas, de medio día, para que ningún alumno quedara excluido por el precio.",
    ],
    check: ["El registro impersonal: «se recomienda», «los resultados indican»", "Cuantificadores en lugar de repetir cifras: la mayoría, uno de cada cuatro, casi la mitad", "Las recomendaciones salen de los datos, no de una opinión personal"],
  },
  {
    slug: "una-beca-para-estudiar-fuera",
    level: "B2",
    title: "Una beca para estudiar fuera",
    kind: "Carta de motivación",
    practises: "justificar una solicitud con la formación y los planes, formular hipótesis con si me concedieran y pedir con cortesía",
    situation: "Una fundación ofrece becas de seis meses para estudiar en una universidad de América Latina. Para solicitar una hay que enviar una carta de motivación. Escribe la tuya.",
    points: ["Preséntate y di qué solicitas", "Explica qué experiencia te ha llevado a pedir la beca", "Cuenta qué harías con ella y por qué has elegido ese destino", "Di qué harías a la vuelta y despídete"],
    useful: [
      ["Para presentar la solicitud", "Me dirijo a ustedes con el fin de… · Quisiera…"],
      ["Para justificar", "Desde que…, tengo claro que… · Si me concedieran…, podría… · Estoy convencida de que…"],
      ["Para cerrar", "Les agradecería que tuvieran en cuenta… · Quedo a su disposición para… · Reciban un cordial saludo,"],
    ],
    model: [
      "Estimados miembros del comité:",
      "Me dirijo a ustedes con el fin de solicitar una de las becas de movilidad que ofrece su fundación para el próximo curso. Soy estudiante de último año de Biología en Oporto y quisiera pasar un semestre en una universidad de Costa Rica.",
      "Desde que colaboré como voluntaria en un proyecto de protección de tortugas marinas, tengo claro que quiero dedicarme a la conservación. Costa Rica es un referente mundial en este campo, y sus universidades ofrecen asignaturas de ecología tropical que no existen en mi país. Si me concedieran la beca, podría además realizar las prácticas en una reserva natural y mejorar mi español, que estudio desde hace cuatro años.",
      "Estoy convencida de que esta experiencia sería decisiva para mi formación. A mi regreso, me gustaría compartir lo aprendido con otros estudiantes mediante charlas en mi facultad.",
      "Les agradecería que tuvieran en cuenta mi solicitud. Quedo a su disposición para ampliar cualquier información.",
      "Reciban un cordial saludo,",
      "Beatriz Fonseca",
    ],
    check: ["El proyecto: qué quiere hacer, dónde y por qué allí", "«Si me concedieran la beca, podría…»: imperfecto de subjuntivo y condicional", "Las fórmulas de cortesía: «quisiera», «les agradecería que tuvieran»"],
  },
  {
    slug: "vivir-en-otro-pais",
    level: "B2",
    title: "Vivir en otro país: ventajas e inconvenientes",
    kind: "Texto argumentativo",
    practises: "exponer ventajas e inconvenientes con conectores de contraste y tomar partido en la conclusión con siempre que y aunque",
    situation: "Escribe un texto para el blog de la clase con este título: «¿Vale la pena irse a vivir a otro país?». Presenta las ventajas y los inconvenientes y da tu opinión al final.",
    points: ["Introduce el tema", "Explica dos ventajas, con un ejemplo", "Explica dos inconvenientes", "Concluye con tu postura"],
    useful: [
      ["Para ordenar", "Para empezar… · Además… · Por otra parte…"],
      ["Para contrastar", "No obstante… · A pesar de que… · Mientras que…"],
      ["Para tomar partido", "Teniendo en cuenta todo lo anterior… · A mi juicio… · Siempre que…"],
    ],
    model: [
      "Cada año, miles de personas hacen las maletas para empezar de nuevo en otro país. Algunas lo hacen por necesidad y otras por curiosidad, pero todas descubren que la experiencia tiene dos caras.",
      "Para empezar, vivir fuera obliga a salir de la rutina y a resolver problemas sin ayuda, lo que da una seguridad difícil de conseguir de otro modo. Además, se aprende un idioma de verdad: quien ha tenido que discutir una factura por teléfono en otra lengua sabe que ninguna clase enseña tanto.",
      "No obstante, el precio es alto. A pesar de que la tecnología acorta las distancias, uno se pierde cumpleaños, bodas y despedidas. Por otra parte, empezar de cero significa aceptar trabajos por debajo de la propia formación, mientras que en el país de origen los amigos avanzan en sus carreras.",
      "Teniendo en cuenta todo lo anterior, a mi juicio vale la pena, siempre que uno se marche con un plan y con la puerta de casa abierta. Quien vuelve, aunque sea al cabo de un año, nunca vuelve siendo el mismo.",
    ],
    check: ["Un párrafo para cada parte: tema, ventajas, inconvenientes y postura", "Los conectores de contraste: no obstante, a pesar de que, mientras que", "El subjuntivo después de «siempre que» y «aunque» en la conclusión"],
  },
  {
    slug: "una-propuesta-para-el-barrio",
    level: "B2",
    title: "Una propuesta para el barrio",
    kind: "Correo formal con una propuesta",
    practises: "describir un problema, proponer un proyecto y explicar sus ventajas con si se aprobara y el condicional, y pedir que se trate en una reunión",
    situation: "Junto a tu edificio hay un solar vacío desde hace años. Escribe un correo a la asociación de vecinos para proponer que se convierta en un huerto comunitario.",
    points: ["Preséntate y explica el motivo del correo", "Describe la situación actual", "Presenta tu propuesta y sus ventajas", "Pide que el tema se trate en la próxima reunión"],
    useful: [
      ["Para proponer", "Les escribo para hacerles una propuesta · Mi propuesta consiste en…"],
      ["Para hablar de las ventajas", "Si se aprobara, … · Además, el barrio ganaría… · sin que la asociación tuviera que…"],
      ["Para pedir", "Les agradecería que incluyeran… · Estaría encantado de… · Un cordial saludo,"],
    ],
    model: [
      "Estimada junta directiva:",
      "Soy Pablo Herrero, vecino del número 14 de la calle Olmo, y les escribo para hacerles una propuesta sobre el solar que hay junto a nuestro edificio.",
      "Como saben, el terreno lleva más de cinco años abandonado. Se ha convertido en un lugar donde se acumula basura y, en verano, la hierba seca supone un riesgo de incendio. Los vecinos nos hemos quejado varias veces, pero la situación no ha cambiado.",
      "Mi propuesta consiste en pedir permiso al ayuntamiento para transformarlo en un huerto comunitario. Si se aprobara, cada familia interesada podría cultivar una pequeña parcela y los niños del colegio tendrían un espacio para aprender al aire libre. Además, el barrio ganaría una zona verde sin que la asociación tuviera que hacer una gran inversión: bastaría con las herramientas y el trabajo de los voluntarios. Varios vecinos ya me han dicho que participarían.",
      "Les agradecería que incluyeran este punto en la próxima reunión. Estaría encantado de presentar el proyecto con más detalle.",
      "Un cordial saludo,",
      "Pablo Herrero",
    ],
    check: ["El problema se describe antes de la propuesta", "La condicional: «si se aprobara», «podría», «tendrían», «ganaría»", "Una petición final concreta y cortés"],
  },

  /* ------------------------------------------------------------------ C1 */
  {
    slug: "debe-ser-gratuita-la-cultura",
    level: "C1",
    title: "¿Debe ser gratuita la cultura?",
    kind: "Ensayo argumentativo",
    practises: "plantear un debate, defender una tesis matizada, anticipar una objeción con ahora bien y cabe objetar, y cerrar sin simplificar",
    situation: "Un periódico digital convoca un concurso de ensayos breves para estudiantes de español con el tema «¿Debe ser gratuita la cultura?». Escribe tu texto.",
    points: ["Plantea el debate y por qué importa", "Defiende una tesis matizada", "Anticipa una objeción y respóndela", "Cierra con una idea que vaya más allá del resumen"],
    useful: [
      ["Para plantear", "A menudo se da por sentado que… · Conviene preguntarse… · El debate no es nuevo, pero…"],
      ["Para matizar y objetar", "Ahora bien… · Cabe objetar que… · No es menos cierto que… · Dicho de otro modo…"],
      ["Para cerrar", "De ahí que… · En última instancia… · Quizá la pregunta no sea…, sino…"],
    ],
    model: [
      "A menudo se da por sentado que la cultura, por ser un bien común, debería estar al alcance de todos sin coste alguno. La idea resulta atractiva, pero conviene preguntarse qué se esconde detrás de la palabra «gratis», porque alguien termina pagando siempre: el Estado, el público o, demasiadas veces, el propio creador.",
      "A mi juicio, el acceso a la cultura debe estar garantizado, lo cual no equivale a que todo deba ser gratuito. Las bibliotecas y los museos públicos cumplen una función que ningún mercado puede asumir: ofrecer a cualquiera, tenga o no recursos, la posibilidad de descubrir lo que todavía no sabe que le interesa. De ahí que su financiación con impuestos esté justificada.",
      "Ahora bien, cabe objetar que, en la era digital, cobrar por una canción o una película es poner puertas al campo: quien quiere algo lo encuentra sin pagar. No es menos cierto, sin embargo, que si aceptamos que las obras circulen sin precio, estamos pidiendo a sus autores que trabajen por vocación, como si escribir o componer no fuera un oficio. Dicho de otro modo: la gratuidad total acabaría reservando la creación a quienes pueden permitirse no cobrar.",
      "Quizá la pregunta no sea, en última instancia, si la cultura debe ser gratuita, sino quién queremos que pueda dedicarse a ella. Una sociedad que desea artistas diversos tendrá que aceptar que el acceso universal y el pago justo no son objetivos opuestos, sino dos caras de la misma política.",
    ],
    check: ["La tesis es matizada: ni todo gratis ni todo de pago", "La objeción se presenta con justicia antes de responderla", "Los conectores de consecuencia y reformulación: «de ahí que» con subjuntivo, «dicho de otro modo»"],
  },
  {
    slug: "resena-critica-de-una-novela",
    level: "C1",
    title: "Reseña crítica de una novela",
    kind: "Reseña crítica",
    practises: "situar una obra, resumirla sin revelar el final, valorarla con matices y justificar cada juicio con el léxico de la crítica",
    situation: "Colaboras en el blog literario de una librería. Escribe la reseña crítica de una novela que hayas leído: no basta con decir si te gustó, hay que justificarlo.",
    points: ["Sitúa la obra: autor, género y punto de partida", "Resume el argumento sin revelar el desenlace", "Analiza un acierto y una debilidad", "Da un juicio final y di a qué lector se dirige"],
    useful: [
      ["Para situar", "Con su segunda novela, … · La obra arranca cuando… · Narrada en primera persona, …"],
      ["Para valorar con matices", "El mayor acierto reside en… · Menos convincente resulta… · Se echa en falta… · Lejos de…"],
      ["Para el juicio final", "Pese a esas irregularidades, … · Estamos ante… · Una lectura recomendable para quien…"],
    ],
    model: [
      "Con su segunda novela, «El invierno de los relojes», Lucía Arana confirma que lo suyo no era la suerte del principiante. La obra arranca cuando Elías, un relojero jubilado de una ciudad de provincias, recibe por correo un reloj que él mismo reparó cuarenta años atrás, acompañado de una nota sin firma.",
      "A partir de ese enigma, la autora construye algo más que una intriga: un retrato de la memoria y de las cuentas pendientes de toda una generación. Narrada en primera persona, con capítulos breves que avanzan y retroceden en el tiempo, la historia va revelando que el verdadero misterio no es quién envía el paquete, sino qué prefirió olvidar quien lo recibe.",
      "El mayor acierto reside en la voz del protagonista, seca, irónica y, sin embargo, capaz de una ternura inesperada. Arana domina el arte de sugerir: lejos de explicar las emociones, las deja asomar en un gesto o en un silencio. Menos convincente resulta la trama secundaria de la sobrina periodista, que parece escrita para otro libro y cuyo desenlace llega de forma algo precipitada: se echa en falta un capítulo más.",
      "Pese a esas irregularidades, estamos ante una novela honesta y bien medida, que se lee con el placer de las historias que confían en la inteligencia del lector. Una lectura recomendable para quien busque algo más que entretenimiento.",
    ],
    check: ["El resumen se detiene antes del desenlace", "Cada valoración lleva su prueba: qué funciona, qué no y por qué", "El léxico de la crítica: acierto, trama, voz, desenlace, irregularidades"],
  },
  {
    slug: "informe-sobre-las-reuniones",
    level: "C1",
    title: "Informe con propuestas de mejora",
    kind: "Informe formal",
    practises: "describir un problema con objetividad, usar estructuras impersonales y nominalizaciones, y proponer con prudencia",
    situation: "Trabajas en una empresa de cuarenta empleados. Muchos consideran que las reuniones de equipo son largas y poco útiles. Redacta para la dirección un informe sobre el problema, con propuestas para mejorarlas.",
    points: ["Indica el objeto del informe y de dónde salen los datos", "Describe la situación con los datos", "Señala las causas principales", "Propón tres medidas concretas"],
    data: ["Cada empleado dedica una media de seis horas semanales a reuniones", "El 70\u00a0% cree que podrían durar la mitad", "En una de cada tres reuniones no se toma ninguna decisión"],
    useful: [
      ["Para el encabezado", "A la atención de… · Asunto: … · El presente informe tiene por objeto…"],
      ["Para describir sin opinar", "Según los datos recogidos, … · Cabe destacar que… · Entre las causas… figuran…"],
      ["Para proponer con prudencia", "Se proponen tres medidas · Sería oportuno que… · Convendría valorar…"],
    ],
    model: [
      "A la atención de la Dirección General",
      "Asunto: funcionamiento de las reuniones de equipo",
      "El presente informe tiene por objeto analizar el funcionamiento de las reuniones de equipo y proponer medidas para mejorar su eficacia. Se basa en un cuestionario respondido por la totalidad de la plantilla durante el mes de octubre.",
      "Según los datos recogidos, cada empleado dedica una media de seis horas semanales a reuniones. Cabe destacar que el 70\u00a0% de los encuestados considera que podrían durar la mitad sin pérdida de información y que, en una de cada tres, no se llega a tomar ninguna decisión. Entre las causas señaladas con mayor frecuencia figuran la ausencia de un orden del día, la convocatoria de personas a quienes el tema no afecta y la falta de un responsable que modere las intervenciones.",
      "A la vista de lo anterior, se proponen tres medidas. En primer lugar, enviar el orden del día con veinticuatro horas de antelación y limitar la duración a cuarenta y cinco minutos. En segundo lugar, convocar únicamente a quienes deban intervenir o decidir, e informar al resto mediante un resumen escrito. Por último, sería oportuno que cada reunión concluyera con un acta breve en la que constaran los acuerdos, los responsables y los plazos.",
      "Convendría valorar la aplicación de estas medidas durante un trimestre y evaluar después sus resultados.",
    ],
    check: ["La impersonalidad: «cabe destacar», «se proponen», sin ningún «yo creo»", "Las nominalizaciones: la ausencia de, la convocatoria de, la falta de", "Cada propuesta se puede medir: un plazo, una duración o un responsable"],
  },
  {
    slug: "carta-de-recomendacion",
    level: "C1",
    title: "Carta de recomendación",
    kind: "Carta de recomendación",
    practises: "avalar a una persona con hechos, graduar los elogios con precisión y mantener el registro formal sin fórmulas vacías",
    situation: "Nora Beltrán, que trabajó tres años en el equipo que diriges, ha solicitado un puesto de coordinadora en una organización internacional. Escribe la carta de recomendación que te ha pedido.",
    points: ["Explica quién eres y qué relación profesional tuviste con ella", "Describe sus funciones y dos logros concretos", "Destaca sus cualidades personales con un ejemplo", "Recomiéndala y ofrece más información"],
    useful: [
      ["Para presentarte", "Por la presente, … · En calidad de… · Tuve ocasión de trabajar con…"],
      ["Para avalar", "Cabe subrayar… · Dio sobradas muestras de… · Buena prueba de ello es que…"],
      ["Para recomendar", "No me cabe duda de que… · La recomiendo sin reservas · Quedo a su entera disposición"],
    ],
    model: [
      "A quien corresponda:",
      "Por la presente, y en calidad de director del departamento de proyectos en el que trabajó, me complace recomendar a la señora Nora Beltrán para el puesto de coordinadora al que opta en su organización. Tuve ocasión de trabajar con ella entre 2021 y 2024, periodo durante el cual formó parte del equipo a mi cargo.",
      "Durante esos años, la señora Beltrán fue responsable de la planificación y el seguimiento de proyectos en cuatro países. Cabe subrayar dos logros: la reorganización del calendario de entregas, que redujo los retrasos de forma notable, y la puesta en marcha de un programa de acogida para los nuevos empleados que sigue vigente hoy.",
      "Más allá de su competencia técnica, dio sobradas muestras de serenidad y de capacidad para mediar. Buena prueba de ello es que, cuando un conflicto entre dos equipos amenazó con paralizar un proyecto, fue ella quien propuso reunir a las partes y quien logró que alcanzaran un acuerdo en una sola tarde. Sabe escuchar, decide con criterio y asume sus errores sin buscar culpables.",
      "No me cabe duda de que desempeñará sus nuevas funciones con el mismo rigor. La recomiendo, por tanto, sin reservas, y quedo a su entera disposición para ampliar esta información.",
      "Atentamente,",
      "Julián Costa",
    ],
    check: ["Hechos antes que adjetivos: cada cualidad lleva un ejemplo", "La gradación del elogio: «de forma notable», «sobradas muestras», «sin reservas»", "Las fórmulas de apertura y de cierre de una carta formal"],
  },
  {
    slug: "acta-de-una-reunion",
    level: "C1",
    title: "Acta de una reunión",
    kind: "Acta",
    practises: "recoger acuerdos con precisión, resumir intervenciones en estilo indirecto y usar el presente y las fórmulas fijas de un acta",
    situation: "Eres el secretario de la asociación cultural de tu barrio. En la reunión de ayer se habló de la fiesta anual, de las cuentas y de la búsqueda de un nuevo local. Redacta el acta.",
    points: ["Indica el lugar, la fecha, los asistentes y el orden del día", "Resume cada punto y las posturas principales", "Recoge los acuerdos, con sus responsables y sus plazos", "Cierra con la fórmula final y la firma"],
    useful: [
      ["Para abrir", "En…, a las…, se reúne… · Asisten… · Excusa su ausencia…"],
      ["Para resumir intervenciones", "La presidenta informa de que… · Se debate la conveniencia de… · Varios socios manifiestan que…"],
      ["Para los acuerdos y el cierre", "Se acuerda por unanimidad… · Se aprueba, con dos abstenciones, … · Sin más asuntos que tratar, se levanta la sesión"],
    ],
    model: [
      "# Acta de la reunión ordinaria de la Asociación Cultural La Fuente",
      "En el salón de actos del centro cívico, a las 19:00 del 12 de marzo, se reúne la asamblea de la asociación. Asisten la presidenta, el tesorero, el secretario y catorce socios. Excusa su ausencia la vicepresidenta.",
      "Orden del día: 1) fiesta anual; 2) cuentas y cuota; 3) búsqueda de un nuevo local.",
      "1. La presidenta informa de que el ayuntamiento ha autorizado el uso de la plaza para la fiesta del 14 de junio. Se debate la conveniencia de contratar una orquesta. Varios socios manifiestan que el gasto sería excesivo y proponen invitar a los grupos de música del barrio. Se acuerda por unanimidad esta segunda opción.",
      "2. El tesorero presenta las cuentas del año anterior, que arrojan un saldo positivo, y advierte de que el aumento de los gastos obligará a revisar la cuota. Se aprueba, con dos abstenciones, una subida de dos euros mensuales a partir de septiembre.",
      "3. Ante la imposibilidad de renovar el contrato del local actual, se constituye una comisión de tres socios que visitará los espacios disponibles y presentará un informe antes del 30 de abril.",
      "Sin más asuntos que tratar, se levanta la sesión a las 20:45, de todo lo cual doy fe como secretario.",
      "El secretario, Andrés Quiroga",
    ],
    check: ["El presente y las formas impersonales: «se reúne», «se acuerda», «se aprueba»", "El estilo indirecto de las intervenciones: «informa de que», «manifiestan que», «advierte de que»", "Cada acuerdo tiene una cifra, un responsable o un plazo"],
  },
  {
    slug: "elogio-de-la-lentitud",
    level: "C1",
    title: "Elogio de la lentitud",
    kind: "Columna de opinión",
    practises: "escribir con voz propia, usar la ironía y la pregunta retórica, alternar frases largas y cortas, y cerrar con una imagen",
    situation: "El periódico de tu universidad te ha ofrecido una columna semanal de tema libre. Escribe la primera, en la que defiendes algo que casi nadie defiende: hacer las cosas despacio.",
    points: ["Empieza con una escena o una confesión", "Desarrolla tu idea con humor o con ironía", "Incluye al menos una pregunta retórica", "Termina con una imagen o una frase que se recuerde"],
    useful: [
      ["Para arrancar", "Confieso que… · El otro día… · Vivimos rodeados de…"],
      ["Para ironizar", "Por lo visto… · Como si… + imperfecto de subjuntivo · Faltaría más"],
      ["Para rematar", "Al fin y al cabo… · Mientras tanto, yo… · Quizá…"],
    ],
    model: [
      "Confieso que soy lento. Lo digo con el pudor de quien admite un vicio, porque en estos tiempos la lentitud se ha convertido, por lo visto, en una falta de educación. El otro día, en la cola de una cafetería, el hombre que iba detrás de mí suspiró tres veces mientras yo decidía entre un café solo y un cortado. Tres suspiros. Como si de mi indecisión dependiera la bolsa de Tokio.",
      "Vivimos rodeados de aparatos que prometen ahorrarnos tiempo y, sin embargo, nunca habíamos tenido tan poco. Escuchamos los mensajes de voz a doble velocidad, vemos las series mientras cocinamos y leemos los titulares, que no las noticias. ¿Qué hacemos, exactamente, con los minutos que ganamos? Sospecho que los gastamos en buscar nuevas maneras de ganar otros.",
      "No pretendo, faltaría más, que nadie llegue tarde al trabajo por contemplar una nube. Pero hay cosas que solo salen bien despacio: un guiso, una amistad, una frase. Quien haya intentado consolar a alguien con prisa sabe de qué hablo. La lentitud no es pereza; es la forma que tiene la atención de tomarse en serio lo que mira.",
      "Al fin y al cabo, nadie recuerda con cariño lo que hizo corriendo. Mientras tanto, yo seguiré dudando en la cola. El señor de los suspiros puede adelantarse, si quiere: el café, cuando por fin lo pida, me sabrá igual de bien.",
    ],
    check: ["La voz: detrás del texto se reconoce a una persona", "La ironía se entiende sin explicarla: «por lo visto», «como si» con imperfecto de subjuntivo", "El ritmo de las frases, y un final que vuelve a la escena del principio"],
  },
];

/* -------------------------------------------------------------- Helpers */
export const ESCRITURA_LEVELS: EscrituraLevel[] = ["A1", "A2", "B1", "B2", "C1"];
/** Words a task of each level asks for. Every model text stays inside the band of its level. */
export const escrituraBand: Record<EscrituraLevel, [number, number]> = { A1: [30, 50], A2: [60, 80], B1: [100, 130], B2: [150, 180], C1: [200, 250] };
export const tareasForLevel = (level: string) => tareasEscritas.filter((item) => item.level === level);
/** «# » marks a heading inside a model text; the mark is never shown. */
export const isModelHeading = (paragraph: string) => paragraph.startsWith("# ");
export const modelLine = (paragraph: string) => paragraph.replace(/^# /, "");
/** Words of the model text: every token with a letter or a digit, so a lone «%» is not a word. */
export const tareaWords = (item: TareaEscrita) => item.model.map(modelLine).join(" ").split(/\s+/).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
export const escrituraLevelPath = (level: string) => `${ESCRITURA_PATH}/${level.toLowerCase()}`;
export const tareaPath = (item: TareaEscrita) => `${escrituraLevelPath(item.level)}#${item.slug}`;
/** Shortest and longest model text of a level, in words. */
export function modelRange(level: string): [number, number] {
  const counts = tareasForLevel(level).map(tareaWords);
  return [Math.min(...counts), Math.max(...counts)];
}

/**
 * The class a writing page shows beside its title: the grammar class of that level that ends in a written text
 * (messages in A2, a complaint in B1, a formal text in B2, formal mail and reports in C1). The first id that is a
 * PRO class of one level wins (app/material-ele/components.tsx, heroClassFor).
 */
export const escrituraClassIds: Record<EscrituraLevel, number[]> = { A1: [344], A2: [385, 377], B1: [416, 425], B2: [466, 465], C1: [498, 504] };

/* ---------------------------------------------- Method, rubric and code */
/** The same five steps for every level; what changes is the time each one takes. */
export const pasosEscritura: { name: string; time: string; how: string }[] = [
  { name: "Leer un modelo", time: "5 min", how: "Lee con el alumno un texto del mismo tipo y subraya lo que puede reutilizar: el saludo, los conectores y la despedida." },
  { name: "Planificar", time: "5 min", how: "El alumno anota una idea por cada punto de la tarea. Sin plan, el texto sale desordenado o se queda corto." },
  { name: "Escribir", time: "10 a 40 min", how: "Sin diccionario al principio y con el número de palabras a la vista. Lo que no sabe decir, lo marca y sigue." },
  { name: "Revisar", time: "5 min", how: "El alumno relee su texto con la lista «Para revisar» de la tarea y cuenta las palabras antes de entregarlo." },
  { name: "Reescribir", time: "en casa", how: "Con tus marcas en el margen, el alumno corrige y pasa el texto a limpio. Sin reescritura, la corrección se olvida." },
];

/** A working rubric for class: four criteria, three points each. It is not the scale of any official exam. */
export const rubricaEscritura: { criterion: string; asks: string; three: string; two: string; one: string }[] = [
  { criterion: "Adecuación", asks: "¿Hace lo que pide la tarea?", three: "Trata todos los puntos y respeta el tipo de texto, el registro y la extensión.", two: "Falta un punto, o el registro cambia a mitad del texto.", one: "Faltan varios puntos, o no es el tipo de texto pedido." },
  { criterion: "Coherencia y cohesión", asks: "¿Se sigue sin esfuerzo?", three: "Las ideas avanzan en orden, con párrafos y conectores variados.", two: "El orden se entiende, pero los conectores se repiten o falta alguno.", one: "Frases sueltas, con saltos entre una idea y la siguiente." },
  { criterion: "Corrección", asks: "¿Qué errores hay?", three: "Errores escasos, que no afectan a las estructuras del nivel.", two: "Algunos errores en estructuras del nivel; el mensaje se entiende.", one: "Errores frecuentes, también en estructuras de niveles anteriores." },
  { criterion: "Vocabulario", asks: "¿Tiene las palabras que necesita?", three: "Palabras precisas y variadas para el tema.", two: "Vocabulario suficiente, con alguna repetición o imprecisión.", one: "Vocabulario escaso, con palabras de otra lengua o inventadas." },
];
export const RUBRICA_MAX = rubricaEscritura.length * 3;

/** Marks for the margin: the teacher writes the letter and the student finds the mistake and corrects it. */
export const codigoEscritura: { mark: string; means: string; example: string }[] = [
  { mark: "G", means: "Gramática: tiempo, modo o concordancia", example: "«Ayer voy al cine» por fui; «la problema» por el problema" },
  { mark: "V", means: "Vocabulario: palabra inexacta o de otra lengua", example: "«Atendí la universidad» por fui a la universidad" },
  { mark: "O", means: "Ortografía y tildes", example: "«tambien» por también; «hiba» por iba" },
  { mark: "P", means: "Puntuación: falta o sobra un signo", example: "«Hola Marta,» por Hola, Marta:" },
  { mark: "C", means: "Conector: falta, sobra o no es el adecuado", example: "«Estaba cansado, pero me acosté» por así que me acosté" },
  { mark: "R", means: "Registro: demasiado formal o demasiado coloquial", example: "«Hola, señor director» por Señor director:" },
  { mark: "F", means: "Falta una palabra", example: "«Voy casa» por voy a casa" },
  { mark: "?", means: "No se entiende: hay que escribir la frase de otra manera", example: "El alumno la explica en voz alta y la reescribe" },
];

/** Connectors a student can be asked for at each level, by what they do in the text. */
export const conectoresEscritura: Record<EscrituraLevel, { add: string; contrast: string; cause: string; order: string }> = {
  A1: { add: "y, también", contrast: "pero", cause: "porque", order: "primero, después" },
  A2: { add: "además", contrast: "pero, en cambio", cause: "por eso, como, así que", order: "primero, luego, al final" },
  B1: { add: "además, incluso", contrast: "sin embargo, aunque", cause: "por lo tanto, ya que", order: "en primer lugar, por último, en resumen" },
  B2: { add: "asimismo, por otra parte", contrast: "no obstante, a pesar de que, mientras que", cause: "por ello, en consecuencia, de modo que", order: "para empezar, en definitiva, en conclusión" },
  C1: { add: "es más, cabe añadir que", contrast: "ahora bien, con todo, si bien", cause: "de ahí que, por ende", order: "dicho de otro modo, en última instancia" },
};

/** Greetings and sign-offs by register. After the greeting come a colon and a new line, never a comma. */
export const formulasCarta: { register: string; when: string; greeting: string; closing: string }[] = [
  { register: "Informal", when: "Amigos, familia y compañeros", greeting: "Hola, Marta: · Querido Luis: · ¡Hola!", closing: "Un abrazo, · Un beso, · Hasta pronto," },
  { register: "Neutro", when: "Correos de trabajo y personas que no conoces bien", greeting: "Buenos días, señora Vidal: · Hola, Carlos:", closing: "Un saludo, · Saludos cordiales," },
  { register: "Formal", when: "Reclamaciones, solicitudes y cartas a instituciones", greeting: "Estimada señora Vidal: · Estimados señores: · A quien corresponda:", closing: "Atentamente, · Reciba un cordial saludo, · Quedo a la espera de su respuesta." },
];

/* ---------------------------------------------------------------- Pages */
type Faq = { question: string; answer: string };
export type EscrituraLevelPage = {
  level: EscrituraLevel;
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  /** Literal answer under the H1, under 40 words. */
  answer: string;
  /** What a student of the level can write, in a teacher's words. */
  can: string;
  /** Grammar and connectors the six tasks stay within. */
  focus: string;
  /** How to run a writing task at this level. */
  how: string;
  /** Class time of one task with its preparation and its revision. */
  minutes: string;
  /** The kinds of text of the level, for tables and cards. */
  kinds: string;
  band: [number, number];
  classIds: number[];
  items: TareaEscrita[];
  faq: Faq[];
};

const levelCopy: Record<EscrituraLevel, { summary: string; can: string; focus: string; how: string; minutes: string }> = {
  A1: {
    summary: "una presentación, una postal, un mensaje para quedar, una descripción, una nota y un anuncio",
    can: "En A1 el alumno escribe mensajes muy breves, con frases sencillas, sobre sí mismo, su familia y su día, si tiene delante un modelo y unas frases de apoyo.",
    focus: "Solo presente de indicativo: ser, estar, tener, hay, gustar, tener que e ir a. Conectores: y, pero, porque y también.",
    how: "Lee el modelo en voz alta, subraya con el alumno las frases que puede reutilizar y pídele que escriba su texto cambiando los datos.",
    minutes: "20 minutos",
  },
  A2: {
    summary: "un correo, un viaje, una invitación, un recuerdo, una reseña y unos planes",
    can: "En A2 el alumno escribe textos breves sobre experiencias, planes y gustos, y une las frases con conectores sencillos. Todavía duda al elegir entre los pasados.",
    focus: "Pretérito perfecto, indefinido e imperfecto, ir a con infinitivo y comparaciones. Conectores: primero, después, por eso, pero y además.",
    how: "Antes de escribir, el alumno cuenta el texto en voz alta siguiendo los puntos de la tarea. Después escribe sin mirar el modelo y lo usa solo para comparar.",
    minutes: "25 minutos",
  },
  B1: {
    summary: "una reclamación, un consejo, una anécdota, una opinión, una carta de presentación y una reseña",
    can: "En B1 el alumno escribe textos claros y ordenados sobre temas conocidos: cuenta experiencias, da su opinión con razones y distingue un correo a un amigo de una carta formal.",
    focus: "Pasados combinados, presente de subjuntivo con consejos y opiniones negativas, condicional y registro formal con usted. Conectores: además, sin embargo, aunque y por lo tanto.",
    how: "Dedica cinco minutos a un esquema, con una línea por párrafo. El alumno escribe, cuenta las palabras y repasa la lista «Para revisar» antes de entregar.",
    minutes: "35 minutos",
  },
  B2: {
    summary: "carta al director, artículo de opinión, informe, carta de motivación, texto argumentativo y propuesta formal",
    can: "En B2 el alumno escribe textos detallados y bien organizados, defiende una postura con argumentos y ejemplos, y adapta el registro a quien lo va a leer.",
    focus: "Imperfecto de subjuntivo, condicionales con si, concesivas y estructuras impersonales. Conectores: no obstante, por un lado y por otro, a pesar de que y en definitiva.",
    how: "Pide un esquema con la tesis y una idea por párrafo. En la revisión, el alumno rodea sus conectores y comprueba que no repite siempre el mismo.",
    minutes: "45 minutos",
  },
  C1: {
    summary: "ensayo, reseña crítica, informe formal, carta de recomendación, acta y columna de opinión",
    can: "En C1 el alumno escribe textos largos, claros y bien estructurados sobre temas complejos, matiza sus opiniones y elige el estilo según el género y el lector.",
    focus: "Matización, impersonalidad, nominalizaciones, estilo indirecto e ironía. Conectores: ahora bien, de ahí que, dicho de otro modo y en última instancia.",
    how: "Trabaja primero el género: quién lee ese texto y qué espera encontrar. Después de escribir, el alumno reescribe un párrafo en otro registro para comprobar que domina los dos.",
    minutes: "60 minutos",
  },
};

const inWords = (n: number) => ["cero", "un", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez"][n] ?? String(n);
const capital = (text: string) => `${text.charAt(0).toUpperCase()}${text.slice(1)}`;
const lower = (text: string) => `${text.charAt(0).toLowerCase()}${text.slice(1)}`;
/** «a, b y c», with «e» before a word that starts with the sound of i. */
const enumerate = (items: string[]) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} ${/^h?i/i.test(items[items.length - 1]) ? "e" : "y"} ${items[items.length - 1]}`);

export const escrituraLevelPages: EscrituraLevelPage[] = ESCRITURA_LEVELS.map((level) => {
  const items = tareasForLevel(level);
  const [min, max] = escrituraBand[level];
  const [shortest, longest] = modelRange(level);
  const copy = levelCopy[level];
  const kinds = enumerate([...new Set(items.map((item) => lower(item.kind)))]);
  return {
    level,
    slug: level.toLowerCase(),
    path: escrituraLevelPath(level),
    title: `Expresión escrita ${level} en español: ${items.length} tareas con modelo para ELE (PDF)`,
    description: `${items.length} tareas de expresión escrita ${level} en español, de ${min} a ${max} palabras, con situación, frases útiles, texto modelo y pautas de corrección. Gratis y para imprimir en PDF.`,
    h1: `Expresión escrita ${level}: ${items.length} tareas de escritura en español con texto modelo`,
    answer: `${capital(inWords(items.length))} tareas de expresión escrita ${level}, de ${min} a ${max} palabras: ${copy.summary}. Cada una con situación, frases útiles, texto modelo y pautas para revisar.`,
    can: copy.can,
    focus: copy.focus,
    how: copy.how,
    minutes: copy.minutes,
    kinds,
    band: [min, max],
    classIds: escrituraClassIds[level],
    items,
    faq: [
      { question: `¿Cuántas palabras tiene un texto de expresión escrita de ${level}?`, answer: `Las tareas de ${level} de esta página piden de ${min} a ${max} palabras, y sus textos modelo tienen de ${shortest} a ${longest}. Con la preparación y la revisión, cada tarea ocupa unos ${copy.minutes} de clase.` },
      { question: `¿Qué tipos de texto se escriben en ${level}?`, answer: `En esta página, ${kinds}. ${copy.can}` },
      { question: `¿Qué gramática se practica al escribir en ${level}?`, answer: copy.focus },
      { question: `¿Cómo se trabaja la expresión escrita con un alumno de ${level}?`, answer: `En cinco pasos: leer un modelo, planificar, escribir, revisar y reescribir. ${copy.how}` },
      { question: "¿Las tareas se pueden imprimir en PDF?", answer: "Sí. El botón «Imprimir o guardar en PDF» prepara la página para el papel, con cada tarea en su propia hoja. Para repartir la tarea sin el texto modelo, ciérralo antes de imprimir: lo que está plegado no sale en el papel." },
      { question: "¿Sirven para preparar un examen oficial?", answer: "Sirven para practicar los tipos de texto y las extensiones habituales del nivel, pero no son modelos de examen ni copian sus instrucciones. Para un examen concreto, completa la práctica con los modelos que publica la institución que lo organiza." },
    ],
  };
});
export const escrituraLevelBySlug = new Map(escrituraLevelPages.map((page) => [page.slug, page]));

const first = ESCRITURA_LEVELS[0];
const last = ESCRITURA_LEVELS[ESCRITURA_LEVELS.length - 1];
const perLevel = tareasEscritas.length / ESCRITURA_LEVELS.length;
export const escrituraHub = {
  path: ESCRITURA_PATH,
  title: `Expresión escrita en español (ELE): ${tareasEscritas.length} tareas por nivel con modelo`,
  description: `Expresión escrita para clase de ELE por nivel, de ${first} a ${last}: ${tareasEscritas.length} tareas con texto modelo, frases útiles, rúbrica y código de corrección. Gratis y para imprimir.`,
  h1: `Expresión escrita en español: ${tareasEscritas.length} tareas de escritura por nivel, de ${first} a ${last}`,
  answer: `${capital(inWords(perLevel))} tareas de escritura por nivel, de ${first} a ${last}, de ${escrituraBand[first][0]} a ${escrituraBand[last][1]} palabras. Cada una trae la situación, frases útiles, un texto modelo y pautas para revisar. Con rúbrica y código de corrección, gratis y para imprimir.`,
  faq: [
    { question: "¿Las tareas de expresión escrita son gratis?", answer: `Sí. Las ${tareasEscritas.length} tareas se leen gratis en la web, con su situación, las frases útiles, el texto modelo y la lista para revisar, y cada página de nivel se puede imprimir o guardar en PDF desde el navegador.` },
    { question: "¿Cuántas palabras debe escribir un alumno en cada nivel?", answer: `En estas tareas, ${enumerate(ESCRITURA_LEVELS.map((level) => `de ${escrituraBand[level][0]} a ${escrituraBand[level][1]} en ${level}`))}. Son extensiones habituales en clase y parecidas a las de los exámenes de cada nivel, aunque estas tareas no son modelos de examen.` },
    { question: "¿Cómo se corrige una redacción en clase de ELE?", answer: "Con marcas en el margen en lugar de la solución: una letra indica el tipo de error y el alumno lo busca y lo corrige. Después reescribe el texto. Para poner nota sirve la rúbrica de cuatro criterios: adecuación, coherencia, corrección y vocabulario." },
    { question: "¿Para qué sirve el texto modelo?", answer: "Para leerlo antes de escribir y ver cómo empieza, cómo se ordena y cómo termina un texto de ese tipo, o para comparar después. No es la única respuesta posible: dos textos muy distintos pueden cumplir igual de bien la misma tarea." },
    { question: "¿Se puede usar en una clase en línea?", answer: "Sí. Comparte la pantalla con la tarea, cierra el texto modelo con un clic y pide al alumno que escriba en el chat o en un documento compartido. Al terminar, abre el modelo y compáralo con su texto, punto por punto." },
  ] satisfies Faq[],
};
