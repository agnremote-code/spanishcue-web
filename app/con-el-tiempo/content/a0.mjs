// Con el tiempo · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Con el tiempo es solo el punto de partida: tus manos, la ventana, las llaves, el tren y el cielo. Toca un globo, explota y hablas de tu vida.", "Over time is only the starting point: your hands, the window, keys, the train and the sky. Tap a balloon, it pops and you talk about your life."),
  categorias: [
    {
      icon: "🕰️", title: t("Con el tiempo", "Over time"),
      questions: [
        t("¿Qué verdura odiabas a los ocho años y hoy comes con gusto?", "Which vegetable did you hate at eight and happily eat today?"),
        t("¿Qué ropa de hace diez años todavía usas?", "Which clothes from ten years ago do you still wear?"),
        t("¿Qué cosa de tu cuarto tiene más años que tú?", "Which thing in your room is older than you?"),
        t("¿Qué palabra en español aprendiste primero?", "Which Spanish word did you learn first?"),
        t("¿Qué juguete viejo guardas todavía en un armario?", "Which old toy do you still keep in a cupboard?"),
      ],
      starters: [t("Antes no me gustaba…", "Before, I did not like…"), t("Todavía uso…", "I still wear…"), t("Guardo…", "I keep…")],
    },
    {
      icon: "🖐️", title: t("Las manos", "Hands"),
      questions: [
        t("¿Qué cicatriz pequeña tienes en una mano?", "Which small scar do you have on one hand?"),
        t("¿Qué crema usas para las manos en invierno?", "Which hand cream do you use in winter?"),
        t("¿Qué plato preparas tú solo, con tus manos, sin receta?", "Which dish do you make by yourself, with your hands, without a recipe?"),
        t("¿De qué color pintas tus uñas o te gustaría pintarlas?", "What colour do you paint your nails or would you like to paint them?"),
        t("¿A quién le das la mano cuando saludas?", "Who do you shake hands with when you say hello?"),
      ],
      starters: [t("Tengo una cicatriz en…", "I have a scar on…"), t("Preparo…", "I make…"), t("Me pinto las uñas de…", "I paint my nails…")],
    },
    {
      icon: "🪟", title: t("La ventana", "The window"),
      questions: [
        t("¿Qué árbol, edificio o montaña aparece en tu ventana favorita?", "Which tree, building or mountain appears in your favourite window?"),
        t("¿Qué cortinas tienes en el dormitorio?", "Which curtains do you have in the bedroom?"),
        t("¿Qué macetas o flores tienen tus vecinos en el balcón?", "Which pots or flowers do your neighbours have on the balcony?"),
        t("¿Qué asiento eliges en el autobús: ventanilla o pasillo?", "Which seat do you choose on the bus: window or aisle?"),
        t("¿Qué planta o adorno tienes junto a una ventana?", "Which plant or decoration do you have next to a window?"),
      ],
      starters: [t("Desde mi ventana veo…", "From my window I see…"), t("Mis cortinas son…", "My curtains are…"), t("Prefiero…", "I prefer…")],
    },
    {
      icon: "🔑", title: t("Las llaves", "Keys"),
      questions: [
        t("¿Qué puerta abre la llave más vieja que tienes?", "Which door does the oldest key you have open?"),
        t("¿Qué llavero tienes y quién te lo dio?", "Which key ring do you have and who gave it to you?"),
        t("¿En qué mueble de la entrada pones las llaves?", "On which piece of furniture in the hall do you put your keys?"),
        t("¿Qué vecino o amigo guarda una llave tuya por si acaso?", "Which neighbour or friend keeps a key of yours just in case?"),
        t("¿Qué haces si te quedas fuera sin llaves?", "What do you do if you get locked out without keys?"),
      ],
      starters: [t("La llave más vieja abre…", "The oldest key opens…"), t("Mi llavero es…", "My key ring is…"), t("Pongo las llaves en…", "I put my keys on…")],
    },
    {
      icon: "🚆", title: t("El tren", "The train"),
      questions: [
        t("¿Qué ciudad de tu país te gustaría visitar en tren?", "Which city in your country would you like to visit by train?"),
        t("¿Qué libro o serie miras en un tren de tres horas?", "Which book or series do you watch on a three-hour train?"),
        t("¿Hay una estación de tren cerca de tu casa?", "Is there a train station near your home?"),
        t("¿Qué bocadillo compras en la estación antes de subir?", "Which sandwich do you buy at the station before boarding?"),
        t("¿Qué tren de tu país es muy rápido o muy lento?", "Which train in your country is very fast or very slow?"),
      ],
      starters: [t("Me gustaría ir a…", "I would like to go to…"), t("En el tren yo…", "On the train I…"), t("Compro…", "I buy…")],
    },
    {
      icon: "☁️", title: t("El cielo", "The sky"),
      questions: [
        t("¿De qué color está el cielo ahora donde estás?", "What colour is the sky now where you are?"),
        t("¿Qué formas ves en las nubes cuando las miras?", "What shapes do you see in the clouds when you look at them?"),
        t("¿En qué pueblo o playa viste muchas estrellas juntas?", "In which village or beach did you see many stars together?"),
        t("¿Qué cielo bonito tienes en una foto del móvil?", "Which beautiful sky do you have in a photo on your phone?"),
        t("¿Te gusta mirar la luna llena?", "Do you like looking at the full moon?"),
      ],
      starters: [t("Ahora el cielo está…", "Now the sky is…"), t("Veo…", "I see…"), t("Me gusta mirar…", "I like looking at…")],
    },
  ],
};
