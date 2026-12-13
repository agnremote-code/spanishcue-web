// Lo que de verdad importa · B1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("¿Qué importa de verdad? Prioridades, amistad, trabajo, felicidad, fracasos y cambios: opinas, das ejemplos y defiendes lo que elegirías.", "What really matters? Priorities, friendship, work, happiness, failures and changes: you give your opinion and examples and defend what you would choose."),
  categorias: [
    {
      icon: "⚖️", title: t("Prioridades", "Priorities"),
      questions: [
        t("¿Qué cambiarías de tu estilo de vida para ganar libertad?", "What would you change about your lifestyle to gain freedom?"),
        t("¿Qué cosas importantes de tu vida reciben menos atención de la que merecen?", "Which important things in your life get less attention than they deserve?"),
        t("¿Qué cosa que antes te obsesionaba hoy te importa poco?", "What used to obsess you that hardly matters to you today?"),
        t("¿Qué harías distinto si supieras que te queda un año en tu ciudad?", "What would you do differently if you knew you had one year left in your city?"),
        t("¿Qué cosa considerada importante por la sociedad no lo es para ti?", "What does society consider important that isn't for you?"),
      ],
      starters: [t("Estaría dispuesto o dispuesta a…", "I would be willing to…"), t("Antes lo más importante era…", "The most important thing used to be…"), t("Para mí no es tan importante…", "For me … isn't so important.")],
    },
    {
      icon: "🤝", title: t("Amistad adulta", "Adult friendship"),
      questions: [
        t("¿Por qué crees que cuesta más hacer amigos de adulto?", "Why do you think it's harder to make friends as an adult?"),
        t("¿Qué hace que una amistad sobreviva a la distancia?", "What makes a friendship survive distance?"),
        t("¿Qué le pides a un buen amigo que no le pides a un hermano?", "What do you ask of a good friend that you don't ask of a brother or sister?"),
        t("¿Qué amigo o amiga conoce todas tus versiones?", "Which friend knows every version of you?"),
        t("¿Cómo se repara una amistad después de una decepción?", "How do you repair a friendship after a disappointment?"),
      ],
      starters: [t("Creo que cuesta porque…", "I think it's harder because…"), t("Una amistad sobrevive cuando…", "A friendship survives when…"), t("Se puede reparar si…", "It can be repaired if…")],
    },
    {
      icon: "🛠️", title: t("Trabajo y sentido", "Work and meaning"),
      questions: [
        t("¿Qué tendría que tener un trabajo para que lo hicieras gratis?", "What would a job need to have for you to do it for free?"),
        t("¿Qué diferencia hay entre un trabajo que paga bien y uno que llena?", "What is the difference between a job that pays well and one that fulfils you?"),
        t("¿Qué aprendiste de un trabajo que no te gustaba nada?", "What did you learn from a job you didn't like at all?"),
        t("¿Cuánto debería ocupar el trabajo en una vida equilibrada?", "How much space should work take up in a balanced life?"),
        t("¿Qué oficio invisible sostiene la vida de todos?", "Which invisible job keeps everyone's life going?"),
      ],
      starters: [t("Lo haría gratis si…", "I would do it for free if…"), t("Un trabajo que llena es…", "A fulfilling job is…"), t("Merece más reconocimiento…", "… deserves more recognition.")],
    },
    {
      icon: "🌻", title: t("Felicidad", "Happiness"),
      questions: [
        t("¿Qué crees que se necesita para ser feliz de verdad?", "What do you think you need to be truly happy?"),
        t("¿Qué persona feliz conoces y qué tiene de especial?", "Which happy person do you know, and what is special about them?"),
        t("¿Cómo ha cambiado tu idea de la felicidad desde la adolescencia?", "How has your idea of happiness changed since your teens?"),
        t("¿Qué cosa te hacía feliz antes y ahora te deja indiferente?", "What used to make you happy and now leaves you indifferent?"),
        t("¿Qué diferencia hay entre estar contento y ser feliz?", "What is the difference between being pleased and being happy?"),
      ],
      starters: [t("Para ser feliz hace falta…", "To be happy you need…"), t("Antes me hacía feliz…", "I used to be made happy by…"), t("La diferencia está en…", "The difference lies in…")],
    },
    {
      icon: "🧗", title: t("Fracasos", "Failures"),
      questions: [
        t("¿Qué fracaso te enseñó más que un éxito?", "What failure taught you more than a success?"),
        t("¿Cuánto tardas en levantarte después de un golpe?", "How long does it take you to get back up after a blow?"),
        t("¿Qué meta dejaste por el camino sin pena?", "What goal did you leave behind without regret?"),
        t("¿Qué le dirías a alguien que tiene miedo de equivocarse?", "What would you say to someone who is afraid of making mistakes?"),
        t("¿Qué error de juventud hoy recuerdas con ternura?", "What youthful mistake do you remember tenderly today?"),
      ],
      starters: [t("Aquel fracaso me enseñó…", "That failure taught me…"), t("Cuando algo sale mal…", "When something goes wrong…"), t("Le diría que…", "I would tell them that…")],
    },
    {
      icon: "🚪", title: t("Cambiar de vida", "Changing your life"),
      questions: [
        t("¿Qué cambio grande de tu vida empezó con una decisión pequeña?", "What big change in your life started with a small decision?"),
        t("¿Qué te haría dejar todo y empezar en otro país?", "What would make you leave everything and start over in another country?"),
        t("¿Qué persona conoces que cambió de vida por completo?", "Who do you know who changed their life completely?"),
        t("¿Qué cambio te da miedo aunque sabes que te haría bien?", "What change scares you even though you know it would do you good?"),
        t("¿Qué señales te indican que es momento de cambiar algo?", "What signs tell you it's time to change something?"),
      ],
      starters: [t("Todo empezó cuando…", "It all started when…"), t("Lo dejaría todo por…", "I would leave everything for…"), t("Me doy cuenta de que tengo que cambiar cuando…", "I realise I have to change when…")],
    },
  ],
};
