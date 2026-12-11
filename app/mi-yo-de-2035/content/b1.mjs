// Mi yo de 2035 · B1: wishes, fears and hypotheses about the next ten years:
// work and AI, housing, ageing, the city, relationships, goals. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Nadie sabe cómo será 2035, pero todos tenemos deseos, miedos y apuestas. Hoy hablas de lo que esperas, de lo que temes y de lo que harías si el futuro dependiera de ti.", "Nobody knows what 2035 will be like, but we all have wishes, fears and bets. Today you talk about what you hope for, what you fear and what you'd do if the future depended on you."),
  categorias: [
    {
      icon: "🤖", title: t("El trabajo y la inteligencia artificial", "Work and artificial intelligence"),
      questions: [
        t("¿Qué parte de tu trabajo te alegraría que hiciera una máquina, y cuál defenderías?", "What part of your job would you be happy for a machine to do, and which part would you defend?"),
        t("¿Qué harías si en 2035 tu profesión dejara de existir?", "What would you do if your profession stopped existing in 2035?"),
        t("¿Qué habilidad crees que será más valiosa dentro de diez años: la técnica o la humana?", "What skill do you think will be most valuable in ten years: technical or human?"),
        t("¿Qué te parece que las empresas usen la IA para elegir a quién contratan?", "What do you think of companies using AI to choose who they hire?"),
        t("¿Qué trabajo nuevo, que hoy no existe, te gustaría probar en el futuro?", "What new job that doesn't exist today would you like to try in the future?"),
      ],
      starters: [t("Me alegraría que…", "I'd be happy if…"), t("Si mi profesión desapareciera,…", "If my profession disappeared,…"), t("Creo que lo más valioso será…", "I think the most valuable thing will be…")],
    },
    {
      icon: "🏘️", title: t("Dónde vivir", "Where to live"),
      questions: [
        t("¿Podrás pagar una casa en 2035 en la ciudad donde vives hoy?", "Will you be able to afford a home in 2035 in the city where you live today?"),
        t("¿Qué te haría dejar la ciudad y mudarte a un pueblo pequeño?", "What would make you leave the city and move to a small village?"),
        t("¿Cómo te imaginas compartir piso a los cuarenta o los cincuenta años?", "How do you imagine sharing a flat at forty or fifty?"),
        t("¿Qué opinas de que tantos jóvenes vivan con sus padres hasta los treinta y tantos?", "What do you think of so many young people living with their parents until their mid-thirties?"),
        t("¿En qué país te gustaría vivir si el clima o la economía te obligaran a emigrar?", "What country would you like to live in if the climate or the economy forced you to emigrate?"),
      ],
      starters: [t("Me temo que…", "I'm afraid that…"), t("Me iría a un pueblo si…", "I'd move to a village if…"), t("Me parece preocupante que…", "I find it worrying that…")],
    },
    {
      icon: "👵", title: t("Hacerse mayor", "Getting older"),
      questions: [
        t("¿Qué te preocupa de cumplir diez años más y qué te ilusiona?", "What worries you about being ten years older, and what excites you?"),
        t("¿Qué persona mayor de tu entorno es tu modelo de cómo quieres envejecer?", "What older person around you is your model for how you want to age?"),
        t("¿Qué cuidado de tu salud empezarías hoy pensando en tu yo de 2035?", "What health habit would you start today thinking of your 2035 self?"),
        t("¿Quién te cuidará si un día lo necesitas, y a quién cuidarás tú?", "Who will take care of you if you need it one day, and who will you take care of?"),
        t("¿Qué edad te parece la mejor de la vida y por qué?", "What age seems the best in life to you, and why?"),
      ],
      starters: [t("Me ilusiona…, pero me preocupa…", "I'm excited about…, but I'm worried about…"), t("Quiero envejecer como…", "I want to age like…"), t("Si lo necesitara,…", "If I needed it,…")],
    },
    {
      icon: "🚲", title: t("La ciudad de 2035", "The city of 2035"),
      questions: [
        t("¿Cómo te gustaría que fuera tu barrio dentro de diez años?", "What would you like your neighbourhood to be like in ten years?"),
        t("¿Qué medio de transporte usarás en 2035 si las ciudades prohíben los coches en el centro?", "What means of transport will you use in 2035 if cities ban cars in the centre?"),
        t("¿Qué espacio público falta en tu ciudad y debería existir en 2035?", "What public space is missing in your city and should exist in 2035?"),
        t("¿Te imaginas viviendo en una ciudad con taxis sin conductor? ¿Qué te parece?", "Can you imagine living in a city with driverless taxis? What do you think?"),
        t("¿Qué haría tu ciudad para soportar veranos cada vez más calurosos?", "What would your city do to cope with hotter and hotter summers?"),
      ],
      starters: [t("Me gustaría que mi barrio tuviera…", "I'd like my neighbourhood to have…"), t("Iría en…", "I'd go by…"), t("Debería haber…", "There should be…")],
    },
    {
      icon: "💞", title: t("Relaciones del futuro", "Relationships of the future"),
      questions: [
        t("¿Cómo crees que se conocerán las parejas en 2035?", "How do you think couples will meet in 2035?"),
        t("¿Qué opinas de las personas que tienen amistades o parejas virtuales con una IA?", "What do you think of people who have virtual friendships or relationships with an AI?"),
        t("¿Qué amistad de hoy te gustaría cuidar para que siga viva en 2035?", "What friendship of today would you like to look after so it's still alive in 2035?"),
        t("¿Qué cambiarías de tu forma de relacionarte para ser más feliz en el futuro?", "What would you change about the way you relate to people to be happier in the future?"),
        t("¿Qué tradición de tu familia te gustaría que siguiera existiendo dentro de diez años?", "What family tradition would you like to still exist in ten years?"),
      ],
      starters: [t("Me imagino que…", "I imagine that…"), t("Me da un poco de pena que…", "It makes me a bit sad that…"), t("Para cuidarla, yo…", "To look after it, I…")],
    },
    {
      icon: "🏁", title: t("Metas", "Goals"),
      questions: [
        t("¿Qué meta te pondrías para 2035 si supieras que no puedes fracasar?", "What goal would you set for 2035 if you knew you couldn't fail?"),
        t("¿Qué te impide hoy empezar algo que quieres tener hecho en diez años?", "What stops you today from starting something you want to have done in ten years?"),
        t("¿Qué sueño abandonaste y quizás retomarías antes de 2035?", "What dream did you give up that you might take up again before 2035?"),
        t("¿Qué consejo te daría tu yo de 2035 si pudiera mandarte un mensaje hoy?", "What advice would your 2035 self give you if they could send you a message today?"),
        t("¿Cómo sabrás en 2035 que tu vida salió bien?", "How will you know in 2035 that your life turned out well?"),
      ],
      starters: [t("Me pondría como meta…", "I'd set myself the goal of…"), t("Lo que me frena es…", "What holds me back is…"), t("Sabré que salió bien si…", "I'll know it turned out well if…")],
    },
  ],
};
