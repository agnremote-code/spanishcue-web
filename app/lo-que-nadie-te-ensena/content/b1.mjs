// Lo que nadie te enseña · B1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para opinar y contar experiencias: hacerse adulto, decir que no, cuidar el cuerpo, las rupturas, los modales y los consejos.", "Six topics to give opinions and share experiences: becoming an adult, saying no, looking after your body, break-ups, manners and advice."),
  categorias: [
    {
      icon: "🗝️", title: t("Hacerse adulto", "Becoming an adult"),
      questions: [
        t("¿Qué responsabilidad de adulto te tomó por sorpresa?", "Which adult responsibility took you by surprise?"),
        t("¿En qué momento sentiste que ya eras adulto de verdad?", "At what moment did you feel you were really an adult?"),
        t("¿Qué cosa de adulto te sigue pareciendo difícil?", "Which grown-up thing still seems difficult to you?"),
        t("¿Qué echas de menos de cuando otros decidían por ti?", "What do you miss about when others decided for you?"),
        t("¿Qué le explicarías a alguien que acaba de cumplir dieciocho años?", "What would you explain to someone who has just turned eighteen?"),
      ],
      starters: [t("Nadie me explicó que…", "Nobody explained to me that…"), t("Uno se siente adulto cuando…", "You feel like an adult when…"), t("Le diría que…", "I would tell them that…")],
    },
    {
      icon: "🚫", title: t("Decir que no", "Saying no"),
      questions: [
        t("¿Con quién te resulta casi imposible negarte a algo?", "Who do you find it almost impossible to refuse?"),
        t("¿Qué compromiso aceptaste solo por no quedar mal?", "Which commitment did you accept just to avoid looking bad?"),
        t("¿Cómo dices que no sin sentirte culpable?", "How do you say no without feeling guilty?"),
        t("¿Qué cambió en tu vida cuando aprendiste a poner límites?", "What changed in your life when you learned to set limits?"),
        t("¿Qué no que alguien te dijo terminó siendo un favor?", "Which no that someone told you ended up being a favour?"),
      ],
      starters: [t("Me cuesta decirle que no a…", "I find it hard to say no to…"), t("Acepté por no quedar mal…", "I accepted so as not to look bad…"), t("Desde que pongo límites…", "Since I set limits…")],
    },
    {
      icon: "🫀", title: t("Cuidar el cuerpo", "Looking after your body"),
      questions: [
        t("¿Qué señal de tu cuerpo aprendiste a escuchar con los años?", "Which signal from your body have you learned to listen to over the years?"),
        t("¿Qué costumbre sana empezaste tarde y ojalá antes?", "Which healthy habit did you start late and wish you had started earlier?"),
        t("¿Cómo cambió tu relación con tu cuerpo desde la adolescencia?", "How has your relationship with your body changed since adolescence?"),
        t("¿Qué haces cuando el estrés se nota en tu cuerpo?", "What do you do when stress shows in your body?"),
        t("¿Qué consejo de salud de tus abuelos sigue funcionando?", "Which health tip from your grandparents still works?"),
      ],
      starters: [t("Mi cuerpo me avisa cuando…", "My body warns me when…"), t("Ojalá hubiera empezado antes a…", "I wish I had started earlier to…"), t("Cuando estoy estresado…", "When I'm stressed…")],
    },
    {
      icon: "💔", title: t("Las rupturas", "Break-ups"),
      questions: [
        t("¿Qué se aprende de una ruptura que no se aprende de otra forma?", "What do you learn from a break-up that you can't learn any other way?"),
        t("¿Cómo se supera el final de una amistad larga?", "How do you get over the end of a long friendship?"),
        t("¿Qué ayuda de verdad a alguien con el corazón roto?", "What really helps someone with a broken heart?"),
        t("¿Qué prefieres después de una ruptura: cortar del todo o quedar como amigos?", "What do you prefer after a break-up: cutting ties completely or staying friends?"),
        t("¿Qué canción o película asocias con un final difícil?", "Which song or film do you associate with a difficult ending?"),
      ],
      starters: [t("De una ruptura aprendes…", "From a break-up you learn…"), t("Lo que más ayuda es…", "What helps most is…"), t("Prefiero…", "I prefer…")],
    },
    {
      icon: "🎩", title: t("Los modales", "Manners"),
      questions: [
        t("¿Qué norma de buena educación te parece pasada de moda?", "Which rule of good manners seems old-fashioned to you?"),
        t("¿Qué falta de educación te molesta muchísimo?", "Which lack of manners bothers you a lot?"),
        t("¿Qué costumbre de cortesía de otro país te sorprendió?", "Which polite custom from another country surprised you?"),
        t("¿Cómo enseñarías modales a un niño sin sermones?", "How would you teach manners to a child without lecturing?"),
        t("¿Qué gesto amable de un desconocido te cambió el día?", "Which kind gesture from a stranger made your day?"),
      ],
      starters: [t("Me parece pasado de moda…", "… seems old-fashioned to me."), t("Me molesta mucho cuando…", "It really bothers me when…"), t("Me sorprendió que…", "I was surprised that…")],
    },
    {
      icon: "🗣️", title: t("Los consejos", "Advice"),
      questions: [
        t("¿Qué consejo recibiste que al principio no entendiste?", "Which advice did you get that you didn't understand at first?"),
        t("¿Qué persona de confianza consultas antes de una decisión importante?", "Which trusted person do you consult before an important decision?"),
        t("¿Qué consejo repites a los demás y a ti te cuesta aplicar?", "Which advice do you repeat to others but find hard to apply yourself?"),
        t("¿Cuándo es mejor escuchar que dar un consejo?", "When is it better to listen than to give advice?"),
        t("¿Qué consejo famoso te parece completamente equivocado?", "Which famous piece of advice seems completely wrong to you?"),
      ],
      starters: [t("Al principio no entendía…", "At first I didn't understand…"), t("Le pido consejo a…", "I ask … for advice."), t("Es mejor escuchar cuando…", "It is better to listen when…")],
    },
  ],
};
