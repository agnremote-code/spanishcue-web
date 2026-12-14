// El tribunal de las cosas pequeñas · A2: real cases from your past: silly
// fights, unfair accusations, childhood punishments, small revenges. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Hoy el tribunal juzga el pasado. Cuentas peleas por tonterías, castigos de tu infancia, acusaciones injustas y pequeñas venganzas. El jurado decide: ¿culpable o inocente?", "Today the court judges the past. You tell about fights over silly things, childhood punishments, unfair accusations and small revenges. The jury decides: guilty or innocent?"),
  categorias: [
    {
      icon: "🥊", title: t("Peleas por tonterías", "Fights over silly things"),
      questions: [
        t("¿Qué discusión ridícula de sobremesa familiar terminó con portazos?", "What ridiculous argument at a family meal ended with slammed doors?"),
        t("¿Por qué cosa pequeña discutiste con un amigo durante días?", "What small thing did you argue with a friend about for days?"),
        t("¿Qué guerra por el mando, la música o el último postre recuerdas?", "What war over the remote, the music or the last dessert do you remember?"),
        t("¿Quién ganó la última discusión absurda en tu casa y cómo?", "Who won the last absurd argument at home, and how?"),
        t("¿Qué pelea de tu infancia con un hermano o un primo recuerdas con risa?", "Which childhood fight with a sibling or cousin do you remember with a laugh?"),
      ],
      starters: [t("Discutimos por…", "We argued about…"), t("Estuvimos sin hablar…", "We didn't speak for…"), t("Al final ganó… porque…", "In the end … won because…")],
    },
    {
      icon: "🧒", title: t("Castigos de la infancia", "Childhood punishments"),
      questions: [
        t("¿Qué castigo te pusieron de niño o niña que te pareció injusto?", "What punishment were you given as a child that seemed unfair to you?"),
        t("¿Qué travesura hiciste que tus padres nunca descubrieron?", "What mischief did you get up to that your parents never found out about?"),
        t("¿Qué hacías cuando te mandaban a tu habitación?", "What did you do when you were sent to your room?"),
        t("¿Qué regla de tu casa rompías siempre?", "Which house rule did you always break?"),
        t("¿Qué castigo de tus padres usarías tú hoy y cuál no?", "Which of your parents' punishments would you use today, and which not?"),
      ],
      starters: [t("Me castigaron por…", "I was punished for…"), t("Nunca se enteraron de que…", "They never found out that…"), t("Siempre rompía la regla de…", "I always broke the rule about…")],
    },
    {
      icon: "😤", title: t("Acusaciones injustas", "Unfair accusations"),
      questions: [
        t("¿De qué te acusaron alguna vez sin que fuera culpa tuya?", "What were you once accused of that wasn't your fault?"),
        t("¿Cómo demostraste que eras inocente?", "How did you prove you were innocent?"),
        t("¿A qué hermano, mascota o fantasma le echaste la culpa de tus travesuras?", "Which sibling, pet or ghost did you blame for your mischief?"),
        t("¿Qué cosa rota en casa tuvo un culpable misterioso?", "What broken thing at home had a mysterious culprit?"),
        t("¿Qué profesor o jefe te regañó por error?", "Which teacher or boss told you off by mistake?"),
      ],
      starters: [t("Me acusaron de…", "I was accused of…"), t("Al final se supo que…", "In the end it came out that…"), t("Le eché la culpa a…", "I blamed…")],
    },
    {
      icon: "🏠", title: t("Convivencias difíciles", "Difficult living together"),
      questions: [
        t("¿Cuál fue el peor compañero de piso, de habitación o de viaje que tuviste?", "Who was the worst flatmate, roommate or travel companion you've had?"),
        t("¿Qué hacía esa persona que te sacaba de quicio?", "What did that person do that drove you mad?"),
        t("¿Qué fiesta o taladro de un vecino te quitó el sueño y cómo terminó?", "Which neighbour's party or drill kept you awake, and how did it end?"),
        t("¿Qué nota o mensaje pasivo-agresivo escribiste o recibiste?", "What passive-aggressive note or message did you write or receive?"),
        t("¿Qué aprendiste de convivir con alguien muy diferente?", "What did you learn from living with someone very different?"),
      ],
      starters: [t("El peor fue…", "The worst was…"), t("Me ponía de los nervios que…", "It got on my nerves that…"), t("Le dejé una nota que decía…", "I left them a note that said…")],
    },
    {
      icon: "😈", title: t("Pequeñas venganzas", "Small revenges"),
      questions: [
        t("¿Qué pequeña venganza hiciste contra alguien que te molestó?", "What small revenge did you take on someone who bothered you?"),
        t("¿Qué broma le gastaste a un hermano, un amigo o un compañero?", "What prank did you play on a sibling, friend or co-worker?"),
        t("¿Qué te hicieron a ti que te pareció una venganza merecida?", "What was done to you that seemed like deserved revenge?"),
        t("¿Qué hiciste la vez que alguien te robó el sitio en una fila o un aparcamiento?", "What did you do the time someone stole your place in a queue or a parking space?"),
        t("¿De qué venganza te arrepentiste después?", "Which revenge did you regret afterwards?"),
      ],
      starters: [t("Para vengarme…", "To get my revenge…"), t("Le gastamos una broma…", "We played a prank…"), t("Me arrepentí porque…", "I regretted it because…")],
    },
    {
      icon: "🙇", title: t("Pedir perdón por algo pequeño", "Apologising for something small"),
      questions: [
        t("¿Por qué tontería pediste perdón la semana pasada?", "What silly thing did you apologise for last week?"),
        t("¿Qué disculpa pequeña nunca diste y todavía piensas en ella?", "What small apology did you never make that you still think about?"),
        t("¿Qué hizo alguien para disculparse contigo de una forma divertida?", "What did someone do to apologise to you in a funny way?"),
        t("¿Cómo te reconciliaste después de una pelea absurda?", "How did you make up after an absurd fight?"),
        t("¿Qué pequeño error tuyo se convirtió en una broma familiar?", "Which small mistake of yours became a family joke?"),
      ],
      starters: [t("Me disculpé por…", "I apologised for…"), t("Nunca le dije que…", "I never told them that…"), t("Ahora en mi familia siempre dicen…", "Now my family always says…")],
    },
  ],
};
