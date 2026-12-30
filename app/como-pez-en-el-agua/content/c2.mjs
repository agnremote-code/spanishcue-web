// Como pez en el agua · C2: philosophical and cultural depth, precise argument. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para pensar en voz alta: estar en tu elemento, lo que llamamos normal, el exilio, el inconformismo, el elogio de la incomodidad y la figura del extranjero.", "Six topics to think aloud about: being in your element, what we call normal, exile, nonconformity, in praise of discomfort and the figure of the foreigner."),
  categorias: [
    {
      icon: "🌊", title: t("Estar en tu elemento", "Being in your element"),
      questions: [
        t("¿Qué revelan sobre tu identidad las horas que se te pasan volando sin que te des cuenta?", "What do the hours that fly by without you noticing reveal about your identity?"),
        t("¿Qué viene primero: el talento que nos hace sentir como pez en el agua o la sensación de estar en nuestro sitio que lo hace florecer?", "What comes first: the talent that makes us feel at home, or the feeling of being in our place that makes it flourish?"),
        t("¿Qué ocurre con una persona que pasa toda su vida laboral lejos de aquello que la hace vibrar?", "What happens to a person who spends their whole working life far from what makes them come alive?"),
        t("¿Hasta qué punto una sociedad puede organizarse para que cada cual encuentre su elemento?", "To what extent can a society be organised so that everyone finds their element?"),
        t("¿Qué riesgo corre quien solo se mueve en los terrenos donde ya se siente seguro?", "What risk does someone run who only moves in the areas where they already feel safe?"),
      ],
      starters: [t("Pierdo la noción del tiempo cuando…", "I lose track of time when…"), t("Me inclino a pensar que el talento…", "I tend to think that talent…"), t("Quien nunca sale de su terreno…", "Someone who never leaves their own ground…")],
    },
    {
      icon: "📐", title: t("Lo normal", "What is normal"),
      questions: [
        t("¿Quién decide qué es normal en una época, y qué precio pagan quienes quedan fuera de esa definición?", "Who decides what is normal in an era, and what price do those left outside that definition pay?"),
        t("¿Qué costumbre que hoy consideramos normal resultará escandalosa dentro de cincuenta años?", "Which custom we consider normal today will seem scandalous in fifty years?"),
        t("¿En qué sentido la normalidad funciona como una forma silenciosa de control social?", "In what sense does normality work as a silent form of social control?"),
        t("¿Qué aspecto de tu vida consideran raro otros y para ti es perfectamente natural?", "What aspect of your life do others find strange that is perfectly natural to you?"),
        t("¿Necesitan las sociedades una idea compartida de normalidad para funcionar?", "Do societies need a shared idea of normality in order to function?"),
      ],
      starters: [t("Lo normal lo decide…", "What is normal is decided by…"), t("Dentro de cincuenta años escandalizará…", "In fifty years … will scandalise people"), t("A otros les parece raro que yo…", "Others find it strange that I…")],
    },
    {
      icon: "🧭", title: t("El exilio", "Exile"),
      questions: [
        t("¿Qué distingue el exilio de una simple mudanza, si en ambos casos uno deja atrás su tierra?", "What distinguishes exile from a simple move, if in both cases you leave your land behind?"),
        t("¿Cómo ha marcado el exilio la literatura y la música del mundo hispano?", "How has exile shaped the literature and music of the Spanish-speaking world?"),
        t("¿Qué le ocurre a la lengua de quien pasa décadas lejos del lugar donde la aprendió?", "What happens to the language of someone who spends decades far from the place where they learned it?"),
        t("¿Existe un exilio interior, el de quien se siente extranjero sin haberse movido nunca de casa?", "Is there an inner exile, that of someone who feels like a foreigner without ever having left home?"),
        t("¿Qué se le debe a quien tuvo que irse cuando por fin puede volver?", "What is owed to someone who had to leave when they can finally come back?"),
      ],
      starters: [t("La diferencia está en…", "The difference lies in…"), t("En la literatura hispana el exilio…", "In Hispanic literature exile…"), t("El exilio interior es…", "Inner exile is…")],
    },
    {
      icon: "🦓", title: t("El inconformismo", "Nonconformity"),
      questions: [
        t("¿Cuándo el inconformismo deja de ser rebeldía auténtica y se convierte en una pose más del mercado?", "When does nonconformity stop being genuine rebellion and become just another market pose?"),
        t("¿Qué inconformistas del pasado, despreciados en su tiempo, admiramos hoy sin reservas?", "Which nonconformists of the past, despised in their time, do we admire today without reservation?"),
        t("¿En qué terreno de tu vida te niegas a seguir la corriente aunque te salga caro?", "In what area of your life do you refuse to go with the flow even if it costs you?"),
        t("¿Puede una sociedad progresar sin una minoría que incomode a la mayoría?", "Can a society progress without a minority that makes the majority uncomfortable?"),
        t("¿Qué diferencia hay entre el inconformista y el simple llevador de la contraria?", "What is the difference between the nonconformist and the mere contrarian?"),
      ],
      starters: [t("Se vuelve una pose cuando…", "It becomes a pose when…"), t("Hoy admiramos a…", "Today we admire…"), t("Me niego a seguir la corriente en…", "I refuse to go with the flow in…")],
    },
    {
      icon: "🪨", title: t("El elogio de la incomodidad", "In praise of discomfort"),
      questions: [
        t("¿Qué aprendizaje decisivo de tu vida solo fue posible porque estabas incómodo?", "What decisive lesson in your life was only possible because you were uncomfortable?"),
        t("¿Hemos convertido la comodidad en un valor moral, como si sentirse bien fuera siempre lo correcto?", "Have we turned comfort into a moral value, as if feeling good were always the right thing?"),
        t("¿Qué perderían el arte y la ciencia en un mundo diseñado para no incomodar a nadie?", "What would art and science lose in a world designed not to make anyone uncomfortable?"),
        t("¿Dónde está la frontera entre la incomodidad que hace crecer y el sufrimiento inútil?", "Where is the boundary between the discomfort that makes you grow and pointless suffering?"),
        t("¿Qué incomodidad eliges voluntariamente porque sabes que te hace mejor?", "What discomfort do you choose voluntarily because you know it makes you better?"),
      ],
      starters: [t("La incomodidad me enseñó…", "Discomfort taught me…"), t("La comodidad no es un valor cuando…", "Comfort is not a value when…"), t("La frontera está en…", "The boundary lies in…")],
    },
    {
      icon: "🧳", title: t("El extranjero", "The foreigner"),
      questions: [
        t("¿Por qué la mirada del extranjero suele ver con más claridad las rarezas de una cultura que la de sus propios habitantes?", "Why does a foreigner's gaze often see a culture's oddities more clearly than its own inhabitants do?"),
        t("¿Qué revela de una sociedad la manera en que trata al recién llegado?", "What does the way a society treats newcomers reveal about it?"),
        t("¿Cuántos años hacen falta para dejar de ser extranjero, o es una condición que nunca se pierde del todo?", "How many years does it take to stop being a foreigner, or is it a condition you never fully lose?"),
        t("¿Qué descubriste de tu propio país la primera vez que lo miraste desde fuera?", "What did you discover about your own country the first time you looked at it from outside?"),
        t("¿En qué sentido todos somos extranjeros en alguna etapa de nuestra propia vida?", "In what sense are we all foreigners at some stage of our own lives?"),
      ],
      starters: [t("El extranjero ve más porque…", "The foreigner sees more because…"), t("Una sociedad se retrata cuando…", "A society reveals itself when…"), t("Mirado desde fuera, mi país…", "Seen from outside, my country…")],
    },
  ],
};
