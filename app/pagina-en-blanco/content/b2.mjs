// Página en blanco · B2: nuanced opinions and personal reflection on varied topics. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para matizar y argumentar: la vocación, el cansancio, los atajos, los recuerdos que inventamos, renunciar y el privilegio.", "Six topics to add nuance and argue: vocation, tiredness, shortcuts, the memories we invent, giving things up and privilege."),
  categorias: [
    {
      icon: "🧭", title: t("La vocación", "Vocation"),
      questions: [
        t("¿Crees que todo el mundo tiene una vocación esperándolo?", "Do you believe everyone has a vocation waiting for them?"),
        t("¿En qué momento supiste a qué querías dedicarte?", "At what moment did you know what you wanted to do for a living?"),
        t("¿Qué profesión admiras aunque nunca la elegirías para ti?", "Which profession do you admire even though you would never choose it?"),
        t("¿Qué ocurre cuando alguien descubre su vocación demasiado tarde?", "What happens when someone discovers their vocation too late?"),
        t("¿Hasta qué punto tu trabajo actual se parece a lo que soñabas de joven?", "To what extent does your current job resemble what you dreamt of when you were young?"),
      ],
      starters: [t("Creo que la vocación…", "I think vocation…"), t("Supe a qué quería dedicarme cuando…", "I knew what I wanted to do when…"), t("Admiro a quienes…", "I admire those who…")],
    },
    {
      icon: "😮‍💨", title: t("El cansancio", "Tiredness"),
      questions: [
        t("¿Qué tipo de cansancio no se cura durmiendo?", "What kind of tiredness is not cured by sleeping?"),
        t("¿Por qué presumimos de estar agotados?", "Why do we boast about being exhausted?"),
        t("¿Qué actividad te cansa el cuerpo pero te descansa la cabeza?", "Which activity tires your body but rests your mind?"),
        t("¿Cómo ha cambiado tu manera de descansar con los años?", "How has your way of resting changed over the years?"),
        t("¿Qué parte de tu cansancio viene de otras personas?", "What part of your tiredness comes from other people?"),
      ],
      starters: [t("Hay un cansancio que…", "There is a tiredness that…"), t("Sé que necesito parar cuando…", "I know I need to stop when…"), t("Presumimos de cansancio porque…", "We boast about tiredness because…")],
    },
    {
      icon: "🏃", title: t("Los atajos", "Shortcuts"),
      questions: [
        t("¿Qué atajo tomaste en la vida que luego te salió caro?", "What shortcut did you take in life that later cost you dearly?"),
        t("¿Cuándo es inteligente buscar el camino más corto?", "When is it smart to look for the shortest way?"),
        t("¿Qué se aprende solo por el camino largo?", "What can only be learnt by taking the long way?"),
        t("¿Qué opinas de quienes llegan lejos gracias a sus contactos?", "What do you think of people who get far thanks to their connections?"),
        t("¿Qué atajo de la vida moderna te parece una trampa?", "Which shortcut of modern life seems like a trap to you?"),
      ],
      starters: [t("Un atajo que me salió caro fue…", "A shortcut that cost me dearly was…"), t("Por el camino largo se aprende…", "On the long way you learn…"), t("Me parece una trampa…", "It seems like a trap to me…")],
    },
    {
      icon: "🧠", title: t("Los recuerdos inventados", "Invented memories"),
      questions: [
        t("¿Qué recuerdo de tu infancia sospechas que has inventado en parte?", "Which childhood memory do you suspect you have partly invented?"),
        t("¿Qué historia familiar cuenta cada uno de forma distinta?", "Which family story does everyone tell differently?"),
        t("¿Cómo influyen las fotos en lo que creemos recordar?", "How do photos influence what we think we remember?"),
        t("¿Qué recuerdo se ha vuelto más bonito con el paso del tiempo?", "Which memory has become more beautiful with the passing of time?"),
        t("¿Qué consecuencias tiene que un testigo recuerde mal un hecho?", "What are the consequences when a witness misremembers an event?"),
      ],
      starters: [t("Sospecho que inventé…", "I suspect I invented…"), t("En mi familia, cada uno cuenta…", "In my family, everyone tells…"), t("Con el tiempo, ese recuerdo…", "Over time, that memory…")],
    },
    {
      icon: "🏳️", title: t("La renuncia", "Giving things up"),
      questions: [
        t("¿A qué renunciaste para conseguir algo importante?", "What did you give up to achieve something important?"),
        t("¿Cuándo es sabio abandonar un proyecto en el que creías?", "When is it wise to abandon a project you believed in?"),
        t("¿Qué renuncia de tus padres te dio más oportunidades a ti?", "Which sacrifice by your parents gave you more opportunities?"),
        t("¿Qué sueño dejaste ir sin tristeza?", "Which dream did you let go of without sadness?"),
        t("¿Por qué cuesta tanto dejar algo en lo que ya invertimos mucho?", "Why is it so hard to let go of something we have already invested a lot in?"),
      ],
      starters: [t("Renuncié a… para…", "I gave up… in order to…"), t("Es sabio abandonar cuando…", "It is wise to give up when…"), t("Mis padres renunciaron a…", "My parents gave up…")],
    },
    {
      icon: "💼", title: t("El privilegio", "Privilege"),
      questions: [
        t("¿Qué privilegio tienes que antes no veías?", "What privilege do you have that you did not see before?"),
        t("¿Qué ventaja de nacimiento te ha abierto puertas?", "What advantage from birth has opened doors for you?"),
        t("¿Cómo se puede hablar de privilegio sin culpar a nadie?", "How can we talk about privilege without blaming anyone?"),
        t("¿Qué privilegio de tus abuelos hoy ha desaparecido?", "Which privilege your grandparents had has disappeared today?"),
        t("¿Qué cosa cotidiana para ti sería un lujo en otra parte del mundo?", "What everyday thing for you would be a luxury elsewhere in the world?"),
      ],
      starters: [t("Antes no veía que…", "I did not use to see that…"), t("Me abrió puertas…", "What opened doors for me was…"), t("En otra parte sería un lujo…", "Elsewhere it would be a luxury…")],
    },
  ],
};
