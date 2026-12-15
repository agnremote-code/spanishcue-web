// Lo que nos da miedo · B1: general life topics, open questions with stories and opinions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para contar y opinar: salir de la zona de confort, las entrevistas de trabajo, compartir piso, los sueños, las estafas y las aficiones de adulto.", "Six topics to tell stories and give opinions: leaving your comfort zone, job interviews, sharing a flat, dreams, scams and adult hobbies."),
  categorias: [
    {
      icon: "🧗", title: t("Salir de la zona de confort", "Leaving your comfort zone"),
      questions: [
        t("¿Qué decisión reciente te sacó de tu zona de confort?", "Which recent decision took you out of your comfort zone?"),
        t("¿Qué cosa nueva te gustaría probar si no tuvieras miedo al ridículo?", "What new thing would you like to try if you weren't afraid of looking silly?"),
        t("¿Qué descubriste de ti cuando hiciste algo que te asustaba?", "What did you discover about yourself when you did something that scared you?"),
        t("¿Qué persona te empujó alguna vez a atreverte con algo difícil?", "Who once pushed you to dare to do something difficult?"),
        t("¿Qué riesgo pequeño tomarías este año para crecer como persona?", "What small risk would you take this year to grow as a person?"),
      ],
      starters: [t("Me atreví a…", "I dared to…"), t("Si no tuviera miedo, probaría…", "If I weren't afraid, I would try…"), t("Me di cuenta de que…", "I realised that…")],
    },
    {
      icon: "💼", title: t("Las entrevistas de trabajo", "Job interviews"),
      questions: [
        t("¿Qué pregunta de una entrevista de trabajo te dejó en blanco?", "Which job interview question left your mind blank?"),
        t("¿Cómo te preparas para una entrevista en la que te juegas mucho?", "How do you prepare for an interview where a lot is at stake?"),
        t("¿Qué impresión crees que das en los primeros cinco minutos de una entrevista?", "What impression do you think you give in the first five minutes of an interview?"),
        t("¿Qué pregunta harías tú a un candidato para conocerlo de verdad?", "What question would you ask a candidate to really get to know them?"),
        t("¿Qué entrevista salió mal pero te enseñó algo importante?", "Which interview went badly but taught you something important?"),
      ],
      starters: [t("Me quedé en blanco cuando…", "My mind went blank when…"), t("Para prepararme, suelo…", "To prepare, I usually…"), t("Yo le preguntaría…", "I would ask them…")],
    },
    {
      icon: "🏠", title: t("Compartir piso", "Sharing a flat"),
      questions: [
        t("¿Qué norma de convivencia pondrías si compartieras piso con desconocidos?", "What house rule would you set if you shared a flat with strangers?"),
        t("¿Qué conflicto de convivencia viviste o te contaron que parece una comedia?", "What flat-sharing conflict did you live through or hear about that sounds like a comedy?"),
        t("¿Qué te molesta más de vivir con otra persona?", "What bothers you most about living with someone else?"),
        t("¿Qué ventajas tiene compartir piso más allá del dinero?", "What are the advantages of sharing a flat beyond money?"),
        t("¿Qué tipo de compañero de piso serías tú, sinceramente?", "What kind of flatmate would you be, honestly?"),
      ],
      starters: [t("Yo pondría una norma: …", "I would set a rule: …"), t("Lo que más me molesta es…", "What bothers me most is…"), t("Sinceramente, yo sería…", "Honestly, I would be…")],
    },
    {
      icon: "💭", title: t("Los sueños", "Dreams"),
      questions: [
        t("¿Qué sueño de anoche o de hace tiempo recuerdas con detalle?", "Which dream from last night or long ago do you remember in detail?"),
        t("¿Qué relación ves entre tus sueños y tus preocupaciones del día?", "What connection do you see between your dreams and your daytime worries?"),
        t("¿Qué pesadilla se repite en tu vida desde hace años?", "Which nightmare has kept coming back in your life for years?"),
        t("¿Qué sueño te dejó pensando todo el día siguiente?", "Which dream left you thinking all the next day?"),
        t("¿A quién le cuentas tus sueños al despertar?", "Who do you tell your dreams to when you wake up?"),
      ],
      starters: [t("Soñé que…", "I dreamed that…"), t("Creo que mis sueños…", "I think my dreams…"), t("Se lo cuento a…", "I tell them to…")],
    },
    {
      icon: "🎣", title: t("Las estafas", "Scams"),
      questions: [
        t("¿Qué estafa por teléfono o por internet intentaron hacerte?", "What phone or internet scam did someone try on you?"),
        t("¿Cómo explicarías a una persona mayor cómo detectar un engaño en línea?", "How would you explain to an older person how to spot an online scam?"),
        t("¿Qué te hace desconfiar de una oferta demasiado buena?", "What makes you distrust an offer that's too good?"),
        t("¿Qué historia de una estafa conoces que te dejó sorprendido?", "What scam story do you know that left you surprised?"),
        t("¿Por qué crees que personas inteligentes también caen en engaños?", "Why do you think intelligent people also fall for scams?"),
      ],
      starters: [t("Una vez me llamaron para…", "Once someone called me to…"), t("Le diría que nunca…", "I would tell them never to…"), t("Desconfío cuando…", "I get suspicious when…")],
    },
    {
      icon: "🎨", title: t("Las aficiones de adulto", "Adult hobbies"),
      questions: [
        t("¿Qué afición empezaste de adulto y te cambió la semana?", "Which hobby did you start as an adult that changed your week?"),
        t("¿Qué hobby de tu infancia te gustaría recuperar?", "Which childhood hobby would you like to take up again?"),
        t("¿Cuánto tiempo a la semana dedicas a algo solo por placer?", "How much time a week do you spend on something just for pleasure?"),
        t("¿Qué afición de otra persona te parece fascinante aunque no la practicarías?", "Which of someone else's hobbies fascinates you even though you wouldn't do it?"),
        t("¿Qué te impide empezar un pasatiempo que te interesa desde hace tiempo?", "What stops you starting a pastime that has interested you for a long time?"),
      ],
      starters: [t("Empecé a… y ahora…", "I started … and now…"), t("De niño me encantaba…", "As a child I loved…"), t("Lo que me impide es…", "What stops me is…")],
    },
  ],
};
