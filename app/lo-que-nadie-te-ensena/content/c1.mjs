// Lo que nadie te enseña · C1: general adult life topics, deep open questions with nuance. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para pensar en voz alta: el sentido común, la vergüenza, la disciplina, las herencias, la lealtad y el aburrimiento. Matizas, das ejemplos y defiendes tu postura.", "Six topics to think out loud: common sense, shame, discipline, inheritances, loyalty and boredom. You add nuance, give examples and defend your position."),
  categorias: [
    {
      icon: "🧠", title: t("El sentido común", "Common sense"),
      questions: [
        t("¿Se puede enseñar el sentido común o se adquiere solo a base de golpes?", "Can common sense be taught, or is it only acquired the hard way?"),
        t("¿Qué cosa que a ti te parece de sentido común resulta rarísima en otras culturas?", "What seems like common sense to you but turns out to be very strange in other cultures?"),
        t("¿Por qué personas brillantes en lo académico a veces carecen de sentido práctico?", "Why do academically brilliant people sometimes lack practical sense?"),
        t("¿Qué decisión tomada contra el sentido común te salió sorprendentemente bien?", "Which decision taken against common sense turned out surprisingly well for you?"),
        t("¿Qué sabiduría práctica de tus mayores corre peligro de perderse con tu generación?", "Which practical wisdom from your elders is at risk of being lost with your generation?"),
      ],
      starters: [t("Creo que el sentido común se…", "I think common sense is…"), t("En otras culturas…", "In other cultures…"), t("Contra todo pronóstico…", "Against all odds…")],
    },
    {
      icon: "😳", title: t("La vergüenza", "Shame"),
      questions: [
        t("¿Qué te daba muchísima vergüenza con veinte años y hoy te resulta indiferente?", "What used to embarrass you enormously at twenty and leaves you indifferent today?"),
        t("¿Cuándo es útil la vergüenza y cuándo se convierte en una cárcel?", "When is shame useful, and when does it become a prison?"),
        t("¿Qué temas siguen dando vergüenza en tu cultura aunque se hable más de ellos?", "Which topics are still embarrassing in your culture even though they're talked about more?"),
        t("¿Qué papel juegan las redes en la vergüenza pública de personas anónimas?", "What role do social networks play in the public shaming of ordinary people?"),
        t("¿Qué harías hoy si de repente dejaras de temer al ridículo?", "What would you do today if you suddenly stopped fearing ridicule?"),
      ],
      starters: [t("Antes me daba vergüenza…", "I used to be embarrassed about…"), t("La vergüenza es útil cuando…", "Shame is useful when…"), t("Sin miedo al ridículo…", "Without fear of ridicule…")],
    },
    {
      icon: "🧱", title: t("La disciplina", "Discipline"),
      questions: [
        t("¿Qué logro de tu vida se debe más a la constancia que al talento?", "Which achievement in your life owes more to perseverance than to talent?"),
        t("¿Dónde termina la disciplina sana y empieza la rigidez que te amarga la vida?", "Where does healthy discipline end and the rigidity that makes life bitter begin?"),
        t("¿Por qué nos cuesta tanto mantener un hábito que sabemos que nos hace bien?", "Why is it so hard for us to keep a habit we know is good for us?"),
        t("¿Qué opinas de la idea de que la motivación es un mito y solo vale la rutina?", "What do you think of the idea that motivation is a myth and only routine counts?"),
        t("¿Qué persona disciplinada admiras y qué precio crees que paga por serlo?", "Which disciplined person do you admire, and what price do you think they pay for it?"),
      ],
      starters: [t("Lo conseguí a base de…", "I achieved it through…"), t("La rigidez empieza cuando…", "Rigidity starts when…"), t("Admiro a… porque…", "I admire… because…")],
    },
    {
      icon: "📜", title: t("Las herencias", "Inheritances"),
      questions: [
        t("¿Qué has heredado de tu familia que no se puede guardar en una caja?", "What have you inherited from your family that can't be kept in a box?"),
        t("¿Por qué las herencias rompen tantas familias que parecían unidas?", "Why do inheritances break up so many families that seemed close?"),
        t("¿Qué te parece que una gran fortuna pase de generación en generación casi sin impuestos?", "What do you think about a great fortune passing from generation to generation almost tax-free?"),
        t("¿Qué rasgo de carácter heredado intentas no transmitir a quienes vienen detrás?", "Which inherited character trait do you try not to pass on to those who come after you?"),
        t("¿Qué objeto modesto de un antepasado tiene para ti un valor enorme?", "Which modest object from an ancestor has enormous value for you?"),
      ],
      starters: [t("De mi familia heredé…", "From my family I inherited…"), t("Las herencias rompen familias porque…", "Inheritances break families because…"), t("Intento no transmitir…", "I try not to pass on…")],
    },
    {
      icon: "🛡️", title: t("La lealtad", "Loyalty"),
      questions: [
        t("¿Hasta dónde llega tu lealtad con un amigo que ha hecho algo claramente mal?", "How far does your loyalty go with a friend who has clearly done something wrong?"),
        t("¿Qué le debe un trabajador a la empresa que le paga, más allá de cumplir el contrato?", "What does a worker owe the company that pays them, beyond fulfilling the contract?"),
        t("¿Qué traición pequeña te dolió más que una grande por venir de quien venía?", "Which small betrayal hurt you more than a big one because of who it came from?"),
        t("¿En qué momento la lealtad a un grupo se vuelve complicidad?", "At what point does loyalty to a group become complicity?"),
        t("¿A qué marcas, equipos o lugares eres fiel sin una razón lógica?", "Which brands, teams or places are you loyal to without any logical reason?"),
      ],
      starters: [t("Mi lealtad llega hasta…", "My loyalty goes as far as…"), t("Me dolió porque venía de…", "It hurt because it came from…"), t("Se vuelve complicidad cuando…", "It becomes complicity when…")],
    },
    {
      icon: "🥱", title: t("El aburrimiento", "Boredom"),
      questions: [
        t("¿Qué idea buena se te ocurrió en un momento de puro aburrimiento?", "Which good idea came to you in a moment of pure boredom?"),
        t("¿Qué perdemos al no aburrirnos nunca desde que llevamos el móvil a todas partes?", "What do we lose by never being bored now that we carry phones everywhere?"),
        t("¿Qué actividad que a todos les encanta a ti te aburre profundamente?", "Which activity that everyone loves bores you deeply?"),
        t("¿Cómo vivían el aburrimiento tus abuelos comparado con tu generación?", "How did your grandparents experience boredom compared with your generation?"),
        t("¿Qué le dirías a un niño que se queja de que no tiene nada que hacer?", "What would you say to a child who complains that they have nothing to do?"),
      ],
      starters: [t("Aburrido se me ocurrió…", "While bored it occurred to me…"), t("Desde que llevamos el móvil…", "Since we've been carrying phones…"), t("Mis abuelos se aburrían…", "My grandparents got bored…")],
    },
  ],
};
