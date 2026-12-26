// Un año más · C2: philosophy of everyday life, fine nuance and argument. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para pensar a fondo: la edad como relato, la esperanza, la lucidez, lo sagrado, la fragilidad y el tedio.", "Six topics to think through in depth: age as a story, hope, lucidity, the sacred, fragility and tedium."),
  categorias: [
    {
      icon: "📖", title: t("La edad como relato", "Age as a story"),
      questions: [
        t("¿Hasta qué punto la edad es un dato biológico y hasta qué punto un relato que nos contamos y nos cuentan?", "To what extent is age a biological fact and to what extent a story we tell ourselves and are told?"),
        t("¿Qué capítulo de tu vida reescribirías si pudieras cambiar solo la manera de contarlo, no los hechos?", "Which chapter of your life would you rewrite if you could change only how it is told, not the facts?"),
        t("¿Por qué cada generación cree que la siguiente madura más tarde y peor?", "Why does every generation believe the next one grows up later and worse?"),
        t("¿Tiene sentido hablar de «la edad adecuada» para enamorarse, estudiar o empezar de nuevo?", "Does it make sense to talk about «the right age» to fall in love, study or start again?"),
        t("¿Qué perdería la vida si no supiéramos cuántos años tenemos?", "What would life lose if we didn't know how old we are?"),
      ],
      starters: [t("La edad es menos un dato que…", "Age is less a fact than…"), t("Contaría ese capítulo como…", "I would tell that chapter as…"), t("Sin saber la edad…", "Without knowing our age…")],
    },
    {
      icon: "🌱", title: t("La esperanza", "Hope"),
      questions: [
        t("¿La esperanza es una virtud activa o una forma elegante de aplazar la acción?", "Is hope an active virtue or an elegant way of postponing action?"),
        t("¿Qué distingue la esperanza de la ingenuidad cuando todo indica lo contrario?", "What distinguishes hope from naivety when everything points the other way?"),
        t("¿En qué momento de tu vida la esperanza fue lo único que te sostuvo?", "At what moment in your life was hope the only thing that held you up?"),
        t("¿Se puede educar a alguien en la esperanza sin mentirle sobre el mundo?", "Can you raise someone to be hopeful without lying to them about the world?"),
        t("¿Qué papel juega la esperanza colectiva en los cambios políticos profundos?", "What role does collective hope play in deep political change?"),
      ],
      starters: [t("La esperanza se vuelve ingenua cuando…", "Hope becomes naive when…"), t("Lo único que me sostuvo…", "The only thing that held me up…"), t("Sin esperanza colectiva…", "Without collective hope…")],
    },
    {
      icon: "🔍", title: t("La lucidez", "Lucidity"),
      questions: [
        t("¿Ver la realidad con total claridad nos hace más libres o más desdichados?", "Does seeing reality with total clarity make us freer or more unhappy?"),
        t("¿Qué ilusión necesaria sigues conservando aun sabiendo que es una ilusión?", "Which necessary illusion do you keep even knowing it is an illusion?"),
        t("¿Qué verdad sobre ti mismo tardaste años en poder mirar de frente?", "Which truth about yourself took you years to be able to face?"),
        t("¿La lucidez llega con la experiencia o la experiencia nos vuelve más cómodos con el autoengaño?", "Does lucidity come with experience, or does experience make us more comfortable with self-deception?"),
        t("¿Qué responsabilidad tiene quien ve con claridad algo que los demás prefieren ignorar?", "What responsibility does someone have who sees clearly something others prefer to ignore?"),
      ],
      starters: [t("Ver todo claro…", "Seeing everything clearly…"), t("Sigo creyendo en… aunque…", "I still believe in … even though…"), t("Quien ve claro debería…", "Whoever sees clearly should…")],
    },
    {
      icon: "🕊️", title: t("Lo sagrado", "The sacred"),
      questions: [
        t("¿Qué queda de lo sagrado en una sociedad que ya no se define por la religión?", "What remains of the sacred in a society that no longer defines itself by religion?"),
        t("¿Qué lugar, objeto o momento es sagrado para ti aunque no seas creyente?", "Which place, object or moment is sacred to you even if you're not a believer?"),
        t("¿Qué debería quedar fuera del mercado por respeto, sin importar cuánto se pague?", "What should stay off the market out of respect, no matter how much is paid?"),
        t("¿Por qué ofende tanto que alguien se burle de lo que otros consideran intocable?", "Why does it offend so much when someone mocks what others consider untouchable?"),
        t("¿Necesitamos rituales compartidos para sentir que una vida tiene peso?", "Do we need shared rituals to feel that a life carries weight?"),
      ],
      starters: [t("Para mí es sagrado…", "For me it is sacred…"), t("Fuera del mercado debería quedar…", "What should stay off the market is…"), t("Ofende porque…", "It offends because…")],
    },
    {
      icon: "🥚", title: t("La fragilidad", "Fragility"),
      questions: [
        t("¿Mostrar fragilidad es hoy una muestra de valentía o una nueva forma de exhibirse?", "Is showing fragility today a sign of courage or a new way of showing off?"),
        t("¿Qué descubriste de ti cuando tu cuerpo o tu mente te recordaron que eras frágil?", "What did you discover about yourself when your body or mind reminded you that you were fragile?"),
        t("¿Una civilización que se cree invulnerable está más cerca de caer?", "Is a civilisation that believes itself invulnerable closer to falling?"),
        t("¿Qué vínculos se vuelven más fuertes precisamente por saberse frágiles?", "Which bonds become stronger precisely because they know they are fragile?"),
        t("¿Cómo cambia la manera de amar a alguien cuando aceptas que puede perderse?", "How does the way you love someone change when you accept they can be lost?"),
      ],
      starters: [t("Mostrarse frágil hoy…", "Showing fragility today…"), t("Aquella vez me di cuenta de que…", "That time I realised that…"), t("Saber que puede perderse…", "Knowing it can be lost…")],
    },
    {
      icon: "🫠", title: t("El tedio", "Tedium"),
      questions: [
        t("¿El tedio es un enemigo que hay que combatir o una señal que conviene escuchar?", "Is tedium an enemy to fight or a signal worth listening to?"),
        t("¿Qué parte de tu rutina te aburre tanto que ya ni la notas?", "Which part of your routine bores you so much that you no longer even notice it?"),
        t("¿Por qué una vida llena de estímulos puede dejarnos más vacíos que una vida monótona?", "Why can a life full of stimulation leave us emptier than a monotonous one?"),
        t("¿Qué grandes obras o decisiones crees que nacieron del puro hastío?", "Which great works or decisions do you think were born of sheer weariness?"),
        t("¿Envejecer bien consiste en no aburrirse nunca o en saber aburrirse con dignidad?", "Does ageing well mean never getting bored or knowing how to be bored with dignity?"),
      ],
      starters: [t("El tedio me avisa de que…", "Tedium warns me that…"), t("Ya ni noto…", "I no longer even notice…"), t("Envejecer bien es…", "Ageing well is…")],
    },
  ],
};
