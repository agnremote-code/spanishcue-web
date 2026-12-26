// Un año más · C1: values and nuance, hypotheses and abstract ideas. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para matizar: las crisis de edad, la indiferencia, la prudencia, la admiración, la compasión y las promesas.", "Six topics to explore in depth: age crises, indifference, prudence, admiration, compassion and promises."),
  categorias: [
    {
      icon: "⌛", title: t("Las crisis de edad", "Age crises"),
      questions: [
        t("¿La famosa crisis de los cuarenta es real o es una excusa para hacer lo que uno siempre quiso?", "Is the famous midlife crisis real or an excuse to do what you always wanted?"),
        t("¿Qué edad marcó para ti un antes y un después, y qué la hizo distinta de las demás?", "Which age marked a before and after for you, and what made it different from the others?"),
        t("¿Por qué ciertas cifras, como los treinta o los cincuenta, nos obligan a hacer balance?", "Why do certain numbers, like thirty or fifty, force us to take stock?"),
        t("¿Qué expectativas sobre la vida adulta descubriste que eran un mito?", "Which expectations about adult life did you discover were a myth?"),
        t("¿Cómo se acompaña a alguien que siente que llegó tarde a todo?", "How do you support someone who feels they arrived late to everything?"),
      ],
      starters: [t("Para mí fue un antes y un después…", "For me it was a turning point…"), t("Esas cifras pesan porque…", "Those numbers weigh on us because…"), t("Resultó ser un mito que…", "It turned out to be a myth that…")],
    },
    {
      icon: "🧊", title: t("La indiferencia", "Indifference"),
      questions: [
        t("¿Qué hace más daño en una relación: una discusión fuerte o la indiferencia?", "What does more harm in a relationship: a big argument or indifference?"),
        t("¿Ante qué noticias del mundo notas que te volviste indiferente con los años?", "To which world news have you noticed you've become indifferent over the years?"),
        t("¿La indiferencia puede ser una forma sana de protegerse o siempre es una pérdida?", "Can indifference be a healthy way to protect yourself or is it always a loss?"),
        t("¿Qué te devuelve las ganas de implicarte cuando sientes que nada te importa?", "What brings back your desire to get involved when you feel nothing matters?"),
        t("¿Por qué pasamos al lado de alguien que duerme en la calle sin mirarlo?", "Why do we walk past someone sleeping on the street without looking at them?"),
      ],
      starters: [t("Duele más la indiferencia porque…", "Indifference hurts more because…"), t("Con los años dejé de…", "Over the years I stopped…"), t("Me devuelve las ganas…", "What brings back my drive is…")],
    },
    {
      icon: "🧭", title: t("La prudencia", "Prudence"),
      questions: [
        t("¿En qué momento la prudencia se convierte en miedo disfrazado?", "At what point does prudence become fear in disguise?"),
        t("¿Qué decisión prudente de tu vida te alegras de haber tomado?", "Which prudent decision in your life are you glad you made?"),
        t("¿Qué oportunidad dejaste pasar por exceso de cautela?", "What opportunity did you let slip through excess caution?"),
        t("¿Se vuelve uno más prudente con la edad o simplemente más cansado?", "Do we become more prudent with age or simply more tired?"),
        t("¿Qué valoras más en un líder: la audacia o la prudencia?", "What do you value more in a leader: boldness or prudence?"),
      ],
      starters: [t("La prudencia se vuelve miedo cuando…", "Prudence turns into fear when…"), t("Me alegro de haber…", "I'm glad I…"), t("En un líder valoro…", "In a leader I value…")],
    },
    {
      icon: "🌟", title: t("La admiración", "Admiration"),
      questions: [
        t("¿A quién admiras hoy que de joven no habrías admirado?", "Who do you admire today that you wouldn't have admired when you were young?"),
        t("¿La admiración nos impulsa a crecer o nos hace sentir pequeños?", "Does admiration push us to grow or make us feel small?"),
        t("¿Qué ocurre cuando conoces de cerca a alguien que admirabas de lejos?", "What happens when you get to know up close someone you admired from afar?"),
        t("¿Por qué nos cuesta tanto decirle a alguien en la cara que lo admiramos?", "Why do we find it so hard to tell someone to their face that we admire them?"),
        t("¿Qué rasgo de una persona anónima te ganó una admiración inesperada?", "Which trait of an ordinary person earned your unexpected admiration?"),
      ],
      starters: [t("Hoy admiro a… porque…", "Today I admire … because…"), t("De cerca la persona resultó…", "Up close the person turned out…"), t("Nos cuesta decirlo porque…", "We find it hard to say because…")],
    },
    {
      icon: "🫶", title: t("La compasión", "Compassion"),
      questions: [
        t("¿Qué diferencia ves entre sentir compasión por alguien y sentir lástima?", "What difference do you see between feeling compassion for someone and feeling pity?"),
        t("¿Somos más compasivos con los desconocidos que con nosotros mismos?", "Are we more compassionate with strangers than with ourselves?"),
        t("¿Qué experiencia dura te volvió más comprensivo con el sufrimiento ajeno?", "Which hard experience made you more understanding of other people's suffering?"),
        t("¿Qué gesto compasivo recibiste en el peor momento y nunca olvidaste?", "Which compassionate gesture did you receive at your worst moment and never forget?"),
        t("¿Qué institución o profesión debería practicar más compasión y menos protocolo?", "Which institution or profession should practise more compassion and less red tape?"),
      ],
      starters: [t("La lástima mira desde arriba, en cambio…", "Pity looks down from above, whereas…"), t("Esa experiencia me enseñó…", "That experience taught me…"), t("Debería haber más compasión en…", "There should be more compassion in…")],
    },
    {
      icon: "🤝", title: t("Las promesas", "Promises"),
      questions: [
        t("¿Qué juramento adolescente sobre la persona que ibas a ser traicionaste con alivio?", "Which teenage vow about the person you would become did you betray with relief?"),
        t("¿Romper una promesa puede ser a veces lo más honesto?", "Can breaking a promise sometimes be the most honest thing to do?"),
        t("¿Qué promesa que alguien te hizo marcó tu manera de confiar?", "Which promise someone made you shaped the way you trust?"),
        t("¿Por qué prometemos para siempre en un mundo donde todo cambia tan rápido?", "Why do we promise forever in a world where everything changes so fast?"),
        t("¿Qué promesas de los políticos recuerdas y cuáles se cumplieron?", "Which politicians' promises do you remember and which were kept?"),
      ],
      starters: [t("A los quince juraba que…", "At fifteen I swore that…"), t("A veces romperla es…", "Sometimes breaking it is…"), t("Prometemos para siempre porque…", "We promise forever because…")],
    },
  ],
};
