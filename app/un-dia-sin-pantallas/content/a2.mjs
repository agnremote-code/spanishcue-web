// Un día sin pantallas · A2: life before smartphones and the days you spent
// offline, told in the past. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Hubo una vida antes de los teléfonos inteligentes, y todos hemos tenido días sin conexión: un viaje, un apagón, un móvil perdido. Hoy recuerdas cómo era y qué pasó.", "There was a life before smartphones, and we've all had days offline: a trip, a power cut, a lost phone. Today you remember what it was like and what happened."),
  categorias: [
    {
      icon: "📼", title: t("Antes de los teléfonos inteligentes", "Before smartphones"),
      questions: [
        t("¿Qué hacías en tu tiempo libre cuando eras pequeño o pequeña, antes de tener móvil?", "What did you do in your free time when you were little, before you had a phone?"),
        t("¿Cómo quedabas con tus amigos sin mensajes ni aplicaciones?", "How did you meet up with your friends without messages or apps?"),
        t("¿Qué programa de televisión esperabas toda la semana?", "Which TV programme did you wait for all week?"),
        t("¿Qué números de teléfono te sabías de memoria de niño o niña?", "Which phone numbers did you know by heart as a child?"),
        t("¿Qué juego de la calle o del patio jugabas cada tarde?", "What street or playground game did you play every afternoon?"),
      ],
      starters: [t("Antes de tener móvil…", "Before I had a phone…"), t("Quedábamos en…", "We used to meet at…"), t("Todas las tardes…", "Every afternoon…")],
    },
    {
      icon: "📞", title: t("Tu primer teléfono", "Your first phone"),
      questions: [
        t("¿Qué modelo, color y tono de llamada tenía aquel primer celular tuyo?", "What model, colour and ringtone did that first mobile of yours have?"),
        t("¿Qué juego o aplicación usabas en tu primer móvil?", "What game or app did you use on your first phone?"),
        t("¿A quién le mandaste tu primer mensaje?", "Who did you send your first text message to?"),
        t("¿Qué problema tuviste con la factura del teléfono alguna vez?", "What problem did you ever have with your phone bill?"),
        t("¿Qué teléfono viejo guardas todavía en un cajón?", "What old phone do you still keep in a drawer?"),
      ],
      starters: [t("Era un…", "It was a…"), t("Me lo regaló…", "It was given to me by…"), t("Todavía guardo…", "I still keep…")],
    },
    {
      icon: "🔌", title: t("El día que se fue internet", "The day the internet went down"),
      questions: [
        t("¿Qué hiciste la última vez que te quedaste sin internet en casa?", "What did you do the last time you were left without internet at home?"),
        t("¿Qué pasó en tu trabajo o en tu clase el día que no funcionó la conexión?", "What happened at your work or in your class the day the connection didn't work?"),
        t("¿Cómo viviste un apagón grande en tu ciudad?", "How did you experience a big power cut in your city?"),
        t("¿Qué descubriste de tu barrio o de tu familia un día sin conexión?", "What did you discover about your neighbourhood or your family on a day without connection?"),
        t("¿Cuánto tiempo aguantaste sin revisar el móvil y qué te hizo volver?", "How long did you last without checking your phone, and what made you go back?"),
      ],
      starters: [t("Cuando se fue internet…", "When the internet went down…"), t("Ese día descubrimos que…", "That day we discovered that…"), t("Aguanté… y después…", "I lasted… and then…")],
    },
    {
      icon: "🏕️", title: t("Viajes desconectados", "Disconnected trips"),
      questions: [
        t("¿En qué viaje estuviste sin señal y qué hiciste esos días?", "On which trip were you without signal, and what did you do those days?"),
        t("¿Cómo te orientaste en un lugar nuevo sin mapas en el teléfono?", "How did you find your way in a new place without maps on your phone?"),
        t("¿Qué viaje recuerdas mejor porque no hiciste casi ninguna foto?", "Which trip do you remember better because you took hardly any photos?"),
        t("¿Qué persona conociste en un viaje porque no estabas mirando una pantalla?", "Who did you meet on a trip because you weren't looking at a screen?"),
        t("¿Qué pasó la vez que perdiste o rompiste el teléfono de viaje?", "What happened the time you lost or broke your phone on a trip?"),
      ],
      starters: [t("En ese viaje no había señal y…", "On that trip there was no signal and…"), t("Me orienté con…", "I found my way with…"), t("Se me cayó en… y…", "I dropped it in… and…")],
    },
    {
      icon: "🖼️", title: t("Fotos y recuerdos", "Photos and memories"),
      questions: [
        t("¿Qué foto en papel de tu infancia es tu favorita?", "Which printed photo from your childhood is your favourite?"),
        t("¿Cuándo imprimiste fotos por última vez y para qué?", "When did you last print photos, and what for?"),
        t("¿Qué momento importante viviste sin hacer ninguna foto?", "What important moment did you live through without taking any photos?"),
        t("¿Qué video o foto viejo encontraste hace poco y te emocionó?", "What old video or photo did you recently find that moved you?"),
        t("¿Qué álbum de fotos de tu familia miraban juntos?", "Which family photo album did you look at together?"),
      ],
      starters: [t("Mi foto favorita es…", "My favourite photo is…"), t("La última vez que imprimimos fotos…", "The last time we printed photos…"), t("No hice fotos y…", "I didn't take photos and…")],
    },
    {
      icon: "🌿", title: t("Un día desconectado", "A disconnected day"),
      questions: [
        t("¿Cuándo pasaste un día entero sin pantallas y cómo te sentiste?", "When did you spend a whole day without screens, and how did you feel?"),
        t("¿Qué hiciste la última vez que te aburriste de verdad?", "What did you do the last time you were truly bored?"),
        t("¿Qué libro de papel leíste de principio a fin en pocos días?", "What paper book did you read from start to finish in a few days?"),
        t("¿Qué conversación larga tuviste sin interrupciones del móvil?", "What long conversation did you have without phone interruptions?"),
        t("¿Qué aprendiste de ti la última vez que apagaste todo?", "What did you learn about yourself the last time you switched everything off?"),
      ],
      starters: [t("Fue un día… porque…", "It was a… day because…"), t("Cuando me aburrí…", "When I got bored…"), t("Me di cuenta de que…", "I realised that…")],
    },
  ],
};
