// Lo que guardamos · A2: life experiences, past and present. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para contar experiencias: los secretos, las mudanzas, los trabajos de verano, los vecinos, perder cosas y las bodas.", "Six topics for telling experiences: secrets, moving house, summer jobs, neighbours, losing things and weddings."),
  categorias: [
    {
      icon: "🤫", title: t("Los secretos", "Secrets"),
      questions: [
        t("¿Qué haces cuando alguien te cuenta un secreto que pesa mucho?", "What do you do when someone tells you a secret that weighs heavily?"),
        t("¿A quién le contabas tus secretos cuando eras adolescente?", "Who did you tell your secrets to when you were a teenager?"),
        t("¿Qué regalo escondiste en casa para que nadie lo encontrara?", "What present did you hide at home so that nobody would find it?"),
        t("¿Qué secreto pequeño de tu infancia puedes contar hoy sin problema?", "What small childhood secret can you tell today without any problem?"),
        t("¿Cuánto tiempo guardaste el secreto de un amigo, sin dar detalles?", "How long did you keep a friend's secret, without giving details?"),
      ],
      starters: [t("Cuando me cuentan un secreto…", "When someone tells me a secret…"), t("Se lo contaba a…", "I used to tell…"), t("Ahora puedo contar que…", "Now I can tell you that…")],
    },
    {
      icon: "🚚", title: t("Las mudanzas", "Moving house"),
      questions: [
        t("¿Qué casa de todas en las que viviste echas de menos?", "Of all the homes you've lived in, which one do you miss?"),
        t("¿Qué tiraste en una mudanza y después te arrepentiste?", "What did you throw out during a move and regret later?"),
        t("¿Qué cosa encontraste en una caja que creías perdida?", "What did you find in a box that you thought was lost?"),
        t("¿Ayudaste alguna vez a un amigo a mudarse? ¿Cómo fue?", "Have you ever helped a friend move? How was it?"),
        t("¿Qué haces el primer día en una casa nueva para sentirte en casa?", "What do you do on the first day in a new home to feel at home?"),
      ],
      starters: [t("Echo de menos la casa de…", "I miss the house in…"), t("Tiré … y me arrepentí", "I threw out … and regretted it"), t("El primer día yo…", "On the first day I…")],
    },
    {
      icon: "🍦", title: t("Los trabajos de verano", "Summer jobs"),
      questions: [
        t("¿Cuál fue tu primer trabajo y cuánto te pagaban?", "What was your first job and how much were you paid?"),
        t("¿Qué aprendiste en un trabajo temporal que todavía usas?", "What did you learn in a temporary job that you still use?"),
        t("¿En qué gastaste el dinero de tu primer verano trabajando?", "What did you spend the money from your first summer working on?"),
        t("¿Qué cliente o jefe de un trabajo temporal no olvidas?", "Which customer or boss from a temporary job can't you forget?"),
        t("¿Qué trabajo de verano te gustaría probar ahora, solo por la experiencia?", "What summer job would you like to try now, just for the experience?"),
      ],
      starters: [t("Mi primer trabajo fue…", "My first job was…"), t("Con mi primer sueldo…", "With my first pay…"), t("Me gustaría probar…", "I'd like to try…")],
    },
    {
      icon: "🏢", title: t("Los vecinos", "Neighbours"),
      questions: [
        t("¿Qué sabes de tus vecinos sin haber hablado nunca con ellos?", "What do you know about your neighbours without ever having spoken to them?"),
        t("¿Qué es lo más raro que oíste a través de la pared?", "What is the strangest thing you've heard through the wall?"),
        t("¿Qué hiciste la última vez que un vecino hizo una fiesta muy ruidosa?", "What did you do the last time a neighbour had a very noisy party?"),
        t("¿Cómo era el vecino más simpático que tuviste?", "What was the nicest neighbour you ever had like?"),
        t("¿Qué regla pondrías en tu edificio o tu calle?", "What rule would you introduce in your building or street?"),
      ],
      starters: [t("De mis vecinos sé que…", "About my neighbours I know that…"), t("Una vez oí…", "Once I heard…"), t("Yo pondría la regla de…", "I would make a rule that…")],
    },
    {
      icon: "🔍", title: t("Perder cosas", "Losing things"),
      questions: [
        t("¿Qué objeto perdido buscaste durante días?", "What lost object did you search for for days?"),
        t("¿Cómo devolviste algo que otra persona había perdido?", "How did you return something someone else had lost?"),
        t("¿Quién de tu familia lo encuentra todo cuando algo desaparece?", "Who in your family finds everything when something goes missing?"),
        t("¿Qué te pasó el día que perdieron tu maleta, o qué harías si pasara?", "What happened the day your suitcase was lost, or what would you do if it happened?"),
        t("¿Qué sistema usas para no perder las cosas importantes?", "What system do you use so you don't lose important things?"),
      ],
      starters: [t("Una vez se me perdió…", "Once I lost…"), t("Lo encuentra todo…", "The one who finds everything is…"), t("Mi sistema es…", "My system is…")],
    },
    {
      icon: "💍", title: t("Las bodas", "Weddings"),
      questions: [
        t("¿Qué boda recuerdas por algo que salió mal?", "Which wedding do you remember because something went wrong?"),
        t("¿Qué es lo más divertido que pasó en una boda que conoces?", "What is the funniest thing that happened at a wedding you know about?"),
        t("¿Bailas en las bodas o prefieres mirar?", "Do you dance at weddings or do you prefer to watch?"),
        t("¿Qué tradición de boda de tu país te parece rara o bonita?", "What wedding tradition in your country seems strange or beautiful to you?"),
        t("¿Te casarías en secreto, sin invitados?", "Would you get married in secret, without guests?"),
      ],
      starters: [t("Recuerdo una boda en la que…", "I remember a wedding where…"), t("En mi país las bodas…", "In my country weddings…"), t("Me casaría así porque…", "I would get married like that because…")],
    },
  ],
};
