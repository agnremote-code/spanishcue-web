// El billete ganador · B1: if you won… hypotheses about your life, your
// people, your work and the strange ethics of the lottery. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Esta vez el billete es de verdad: diez millones. Pero antes de cobrar, te sientas a pensar. ¿Qué cambiarías? ¿A quién se lo dirías? ¿Seguirías siendo la misma persona?", "This time the ticket is real: ten million. But before cashing it, you sit down to think. What would you change? Who would you tell? Would you still be the same person?"),
  categorias: [
    {
      icon: "🤫", title: t("¿Se lo contarías a alguien?", "Would you tell anyone?"),
      questions: [
        t("¿Qué persona sería la primera en saberlo y cuál la última?", "Who would be the first to know, and who the last?"),
        t("¿Qué harías para que la noticia no se supiera en tu barrio?", "What would you do so that the news didn't get out in your neighbourhood?"),
        t("¿Cómo crees que reaccionaría tu familia si se enterara por otra persona?", "How do you think your family would react if they found out from someone else?"),
        t("¿Qué amigo cambiaría contigo si supiera que eres millonario o millonaria?", "Which friend would change with you if they knew you were a millionaire?"),
        t("¿Qué excusa inventarías para explicar tu nueva vida?", "What excuse would you invent to explain your new life?"),
      ],
      starters: [t("Se lo contaría solo a…", "I would only tell…"), t("Lo ocultaría porque…", "I would hide it because…"), t("Diría que…", "I would say that…")],
    },
    {
      icon: "🔁", title: t("Qué cambiaría", "What would change"),
      questions: [
        t("¿Qué cambiarías de tu vida al día siguiente y qué dejarías exactamente igual?", "What would you change in your life the next day, and what would you leave exactly the same?"),
        t("¿En qué ciudad o país vivirías si el dinero no fuera un problema?", "In which city or country would you live if money weren't a problem?"),
        t("¿Qué cosa de tu rutina seguirías haciendo aunque tuvieras diez millones?", "What part of your routine would you keep doing even with ten million?"),
        t("¿Qué te daría miedo perder si de repente fueras rico o rica?", "What would you be afraid of losing if you suddenly became rich?"),
        t("¿En qué detalle concreto de tu día notarías que tu felicidad cambió?", "In what specific detail of your day would you notice that your happiness had changed?"),
      ],
      starters: [t("Al día siguiente…", "The next day…"), t("Viviría en… porque…", "I would live in… because…"), t("Seguiría…", "I would keep…")],
    },
    {
      icon: "💼", title: t("El trabajo después del premio", "Work after the prize"),
      questions: [
        t("¿Seguirías trabajando aunque no lo necesitaras? ¿En qué?", "Would you keep working even if you didn't need to? At what?"),
        t("¿Qué proyecto empezarías que hoy no puedes por falta de dinero?", "What project would you start that you can't today for lack of money?"),
        t("¿Qué estudiarías si no tuvieras que pensar en ganarte la vida?", "What would you study if you didn't have to think about earning a living?"),
        t("¿Cómo te despedirías de tu trabajo actual si decidieras dejarlo?", "How would you say goodbye to your current job if you decided to leave it?"),
        t("¿Qué opinas de los ganadores que siguen yendo a trabajar el lunes?", "What do you think of winners who still go to work on Monday?"),
      ],
      starters: [t("Seguiría trabajando en…", "I would keep working in…"), t("Empezaría…", "I would start…"), t("Me despediría…", "I would say goodbye…")],
    },
    {
      icon: "🤝", title: t("Dinero y relaciones", "Money and relationships"),
      questions: [
        t("¿Cómo repartirías el premio entre tu familia sin crear peleas?", "How would you share the prize among your family without causing fights?"),
        t("¿Qué harías si un amigo te pidiera una cantidad enorme para un negocio?", "What would you do if a friend asked you for a huge amount for a business?"),
        t("¿Cómo sabrías si alguien te quiere por ti o por tu dinero?", "How would you know if someone loves you for yourself or for your money?"),
        t("¿Qué opinas de las parejas que firman un contrato para separar sus bienes?", "What do you think of couples who sign a contract to keep their assets separate?"),
        t("¿Qué regalo harías a la persona que más te ayudó en la vida?", "What present would you give the person who helped you most in life?"),
      ],
      starters: [t("Lo repartiría…", "I would share it…"), t("Le diría que…", "I would tell them that…"), t("Lo sabría porque…", "I would know because…")],
    },
    {
      icon: "❤️‍🔥", title: t("Generosidad", "Generosity"),
      questions: [
        t("¿Qué parte del premio donarías y a qué causa?", "What part of the prize would you donate, and to what cause?"),
        t("¿Qué problema de tu ciudad intentarías resolver con tu dinero?", "What problem in your city would you try to solve with your money?"),
        t("¿Ayudarías a desconocidos o solo a personas cercanas?", "Would you help strangers or only people close to you?"),
        t("¿Qué opinas de los famosos que publican sus donaciones en las redes?", "What do you think of celebrities who post their donations on social media?"),
        t("¿Qué harías para que tu dinero ayudara de verdad y no se perdiera?", "What would you do so that your money really helped and wasn't wasted?"),
      ],
      starters: [t("Donaría… a…", "I would donate… to…"), t("Intentaría resolver…", "I would try to solve…"), t("Me parece bien siempre que…", "It seems fine to me as long as…")],
    },
    {
      icon: "🎰", title: t("La lotería, ¿buena idea?", "The lottery: a good idea?"),
      questions: [
        t("¿Qué opinas de que el Estado gane dinero con la lotería y las apuestas?", "What do you think of the state making money from the lottery and betting?"),
        t("¿Por qué crees que tanta gente juega aunque sabe que casi nunca toca?", "Why do you think so many people play even though they know they almost never win?"),
        t("¿Qué piensas de la publicidad de casas de apuestas que ven los adolescentes?", "What do you think of betting-company advertising that teenagers see?"),
        t("¿Qué harías si un amigo tuyo empezara a gastar demasiado en apuestas?", "What would you do if a friend of yours started spending too much on betting?"),
        t("¿Qué prefieres: una posibilidad mínima de ganar millones o un premio pequeño seguro?", "What do you prefer: a tiny chance of winning millions or a small, certain prize?"),
      ],
      starters: [t("Me parece contradictorio que…", "It seems contradictory to me that…"), t("La gente juega porque…", "People play because…"), t("Prefiero… porque…", "I prefer… because…")],
    },
  ],
};
