// Dormir es un lujo · A2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Cuentas historias: un viaje largo, un gran cambio, una noche sin dormir, los juegos de la infancia, un día perfecto y un susto.", "You tell stories: a long trip, a big change, a sleepless night, childhood games, a perfect day and a fright."),
  categorias: [
    {
      icon: "🚆", title: t("Un viaje largo", "A long trip"),
      questions: [
        t("¿Cuál fue el viaje más largo que hiciste en tren, autobús o avión?", "What was the longest trip you ever took by train, bus or plane?"),
        t("¿Cómo pasaste las horas durante ese viaje?", "How did you spend the hours during that trip?"),
        t("¿A quién conociste en el camino?", "Who did you meet along the way?"),
        t("¿Qué problema tuviste al llegar a tu destino?", "What problem did you have when you reached your destination?"),
        t("¿Qué aprendiste sobre ti en aquel viaje?", "What did you learn about yourself on that trip?"),
      ],
      starters: [t("El viaje más largo fue…", "The longest trip was…"), t("Durante el viaje…", "During the trip…"), t("Al llegar…", "When I arrived…")],
    },
    {
      icon: "🔄", title: t("Un gran cambio", "A big change"),
      questions: [
        t("¿Qué cambio importante hiciste en los últimos años?", "What important change did you make in the last few years?"),
        t("¿Qué te preocupaba la noche antes de empezar?", "What worried you the night before you started?"),
        t("¿Quién te apoyó cuando todo era nuevo?", "Who supported you when everything was new?"),
        t("¿Qué cosa de tu vida anterior dejaste atrás con alegría?", "What part of your previous life did you happily leave behind?"),
        t("¿Qué costumbre nueva apareció con ese cambio?", "What new habit came with that change?"),
      ],
      starters: [t("Hace unos años cambié…", "A few years ago I changed…"), t("Tenía miedo de…", "I was afraid of…"), t("Ahora mi rutina…", "Now my routine…")],
    },
    {
      icon: "🌃", title: t("Una noche sin dormir", "A sleepless night"),
      questions: [
        t("¿Por qué pasaste una noche entera despierto o despierta?", "Why did you spend a whole night awake?"),
        t("¿Qué hiciste durante esas horas?", "What did you do during those hours?"),
        t("¿Cómo te sentías al día siguiente?", "How did you feel the next day?"),
        t("¿Con quién hablaste aquella noche?", "Who did you talk to that night?"),
        t("¿Qué pensamientos te mantenían despierto?", "What thoughts kept you awake?"),
      ],
      starters: [t("Pasé la noche despierto porque…", "I stayed awake all night because…"), t("Al día siguiente…", "The next day…"), t("Pensaba en…", "I was thinking about…")],
    },
    {
      icon: "🪀", title: t("Juegos de la infancia", "Childhood games"),
      questions: [
        t("¿A qué juego de la calle jugabas con otros niños?", "What street game did you play with other children?"),
        t("¿Qué juguete querías y nunca tuviste?", "What toy did you want and never have?"),
        t("¿Qué juego inventaban tus amigos y tú?", "What game did you and your friends invent?"),
        t("¿Dónde jugabas cuando hacía mal tiempo?", "Where did you play when the weather was bad?"),
        t("¿Qué juego de tu infancia enseñarías a un niño hoy?", "Which game from your childhood would you teach a child today?"),
      ],
      starters: [t("Jugábamos a…", "We used to play…"), t("Quería tener…", "I wanted to have…"), t("Enseñaría…", "I would teach…")],
    },
    {
      icon: "🌞", title: t("Un día perfecto", "A perfect day"),
      questions: [
        t("¿Qué día de tu vida fue casi perfecto?", "Which day of your life was almost perfect?"),
        t("¿Qué personas compartieron contigo ese día?", "Who shared that day with you?"),
        t("¿Qué comiste o bebiste ese día?", "What did you eat or drink that day?"),
        t("¿Qué detalle pequeño lo hizo especial?", "What small detail made it special?"),
        t("¿Qué harías para repetir un día así?", "What would you do to have a day like that again?"),
      ],
      starters: [t("Un día perfecto fue…", "A perfect day was…"), t("Estaba con…", "I was with…"), t("Lo especial fue…", "What was special was…")],
    },
    {
      icon: "😱", title: t("Un susto", "A fright"),
      questions: [
        t("¿Cuál fue el peor susto de tu vida?", "What was the worst fright of your life?"),
        t("¿Qué ruido o imagen te asustó tanto?", "What noise or image scared you so much?"),
        t("¿Cómo reaccionaste en ese momento?", "How did you react at that moment?"),
        t("¿Quién te ayudó a tranquilizarte?", "Who helped you calm down?"),
        t("¿Ahora te ríes de aquel susto o todavía te da miedo?", "Do you laugh about that fright now, or does it still scare you?"),
      ],
      starters: [t("El peor susto fue…", "The worst fright was…"), t("Estaba en…", "I was in…"), t("Reaccioné…", "I reacted…")],
    },
  ],
};
