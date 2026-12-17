// Cuestión de suerte · B2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis debates de la vida adulta: la lotería de nacer, el deporte y el dinero, las aplicaciones de citas, la publicidad, la medicina alternativa y la amistad con una expareja.", "Six debates from adult life: the lottery of birth, sport and money, dating apps, advertising, alternative medicine and staying friends with an ex."),
  categorias: [
    {
      icon: "🍀", title: t("La lotería de nacer", "The lottery of birth"),
      questions: [
        t("¿Qué parte de lo que tienes se debe al lugar y a la familia en que naciste?", "How much of what you have is due to the place and family you were born into?"),
        t("¿Qué privilegio tuyo no notabas hasta que conociste a alguien sin él?", "Which privilege of yours did you not notice until you met someone without it?"),
        t("¿Hasta qué punto puede un sistema educativo compensar la mala suerte de origen?", "To what extent can an education system make up for bad luck at birth?"),
        t("¿Qué cambiaría en tu carácter si hubieras crecido en otro continente?", "What would change in your character if you had grown up on another continent?"),
        t("¿Debería una herencia muy grande pagar más impuestos para repartir mejor las oportunidades?", "Should a very large inheritance pay more tax to share opportunities more fairly?"),
      ],
      starters: [t("Creo que en parte se debe a…", "I think it is partly due to…"), t("No me di cuenta hasta que…", "I didn't realise until…"), t("Si hubiera crecido en…", "If I had grown up in…")],
    },
    {
      icon: "⚽", title: t("El deporte y el dinero", "Sport and money"),
      questions: [
        t("¿Te parece justo que un futbolista gane en un mes lo que una enfermera en toda su vida?", "Does it seem fair to you that a footballer earns in a month what a nurse earns in a lifetime?"),
        t("¿Qué se pierde cuando un club de barrio se convierte en una empresa?", "What is lost when a local club turns into a business?"),
        t("¿Qué deportista admiras más por su conducta que por sus resultados?", "Which athlete do you admire more for their behaviour than for their results?"),
        t("¿Deberían los grandes eventos deportivos celebrarse en países que no respetan los derechos humanos?", "Should big sporting events be held in countries that don't respect human rights?"),
        t("¿Por qué el deporte despierta pasiones que ninguna otra actividad consigue?", "Why does sport stir passions that no other activity manages to?"),
      ],
      starters: [t("Me parece injusto porque…", "It seems unfair to me because…"), t("Admiro a…", "I admire…"), t("El deporte despierta…", "Sport stirs…")],
    },
    {
      icon: "📲", title: t("Las aplicaciones de citas", "Dating apps"),
      questions: [
        t("¿Qué ganamos y qué perdemos al buscar pareja con un catálogo de perfiles?", "What do we gain and what do we lose by looking for a partner through a catalogue of profiles?"),
        t("¿Por qué crees que tanta gente miente un poco en su perfil?", "Why do you think so many people lie a little on their profile?"),
        t("¿Qué historia de amor nacida en una aplicación conoces de cerca?", "Which love story born on an app do you know closely?"),
        t("¿Cambian estas aplicaciones nuestra forma de comprometernos con una persona?", "Do these apps change the way we commit to a person?"),
        t("¿Dónde se conocían las parejas antes y qué tenía de bueno aquella manera?", "Where did couples meet before and what was good about that way?"),
      ],
      starters: [t("Ganamos…, pero perdemos…", "We gain…, but we lose…"), t("Conozco una pareja que…", "I know a couple who…"), t("Antes la gente se conocía…", "People used to meet…")],
    },
    {
      icon: "📣", title: t("La publicidad", "Advertising"),
      questions: [
        t("¿Qué anuncio te convenció de comprar algo que luego no necesitabas?", "Which advert convinced you to buy something you later didn't need?"),
        t("¿Qué límites pondrías a la publicidad dirigida a niños?", "What limits would you set on advertising aimed at children?"),
        t("¿Por qué recordamos canciones de anuncios de hace veinte años?", "Why do we remember jingles from adverts twenty years ago?"),
        t("¿Qué opinas de los influencers que cobran por recomendar productos?", "What do you think of influencers who are paid to recommend products?"),
        t("¿Cómo sería tu ciudad sin carteles publicitarios?", "What would your city be like without billboards?"),
      ],
      starters: [t("Una vez compré…", "Once I bought…"), t("Yo prohibiría…", "I would ban…"), t("Sin carteles, mi ciudad…", "Without billboards, my city…")],
    },
    {
      icon: "🌿", title: t("La medicina alternativa", "Alternative medicine"),
      questions: [
        t("¿Qué remedio casero de tu familia sigues usando aunque la ciencia no lo apoye?", "Which family home remedy do you still use even though science doesn't back it?"),
        t("¿Dónde está la frontera entre una tradición inofensiva y un engaño peligroso?", "Where is the line between a harmless tradition and a dangerous deception?"),
        t("¿Por qué muchas personas confían más en un curandero que en un médico?", "Why do many people trust a healer more than a doctor?"),
        t("¿Debería la sanidad pública pagar terapias como la acupuntura?", "Should public health care pay for therapies such as acupuncture?"),
        t("¿Qué papel juega la fe del paciente en su recuperación?", "What role does the patient's faith play in their recovery?"),
      ],
      starters: [t("En mi familia siempre…", "In my family we always…"), t("La frontera está en…", "The line is…"), t("Creo que la fe…", "I think faith…")],
    },
    {
      icon: "🤝", title: t("La amistad con una expareja", "Staying friends with an ex"),
      questions: [
        t("¿Se puede ser amigo de verdad de alguien a quien amaste?", "Can you truly be friends with someone you once loved?"),
        t("¿Qué le molestaría a tu pareja actual de una amistad con tu ex?", "What would bother your current partner about a friendship with your ex?"),
        t("¿Qué ruptura conoces que terminó tan bien que todavía se llevan bien?", "Which break-up do you know of that ended so well that they still get on?"),
        t("¿Qué deberíamos devolver y qué guardar después de una separación?", "What should we give back and what should we keep after a break-up?"),
        t("¿Cuánto tiempo hace falta para pasar del amor a la amistad?", "How long does it take to go from love to friendship?"),
      ],
      starters: [t("Creo que sí se puede…", "I think it is possible…"), t("Le molestaría…", "It would bother them…"), t("Hace falta tiempo para…", "It takes time to…")],
    },
  ],
};
