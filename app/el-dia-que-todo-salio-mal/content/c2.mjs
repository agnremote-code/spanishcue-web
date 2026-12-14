// El día que todo salió mal · C2: catastrophe and meaning, the stories we
// tell about failure, forgiveness and contingency. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("La última sesión sobre el día que todo salió mal ya no habla de paraguas ni de trenes perdidos. Habla de lo que el desastre revela: cómo lo contamos, a quién culpamos, qué perdonamos y qué sentido le damos.", "The last session about the day everything went wrong no longer talks about umbrellas or missed trains. It talks about what disaster reveals: how we tell it, who we blame, what we forgive and what meaning we give it."),
  categorias: [
    {
      icon: "📖", title: t("Contar el desastre", "Telling the disaster"),
      questions: [
        t("¿Qué versión de tu peor día cuentas en las cenas y qué detalle omites siempre, aunque sea el más verdadero?", "Which version of your worst day do you tell at dinners, and which detail do you always leave out, even though it's the truest?"),
        t("¿Por qué los relatos de catástrofes nos fascinan tanto, desde la tragedia griega hasta las series de desastres?", "Why are we so fascinated by stories of catastrophe, from Greek tragedy to disaster series?"),
        t("¿Qué te parece que algunas personas conviertan su sufrimiento en contenido que monetizan en redes?", "What do you think of some people turning their suffering into content they monetise on social media?"),
        t("¿Qué palabra de tu idioma describe con exactitud un tipo de desastre que en otros idiomas no tiene nombre?", "Which word in your language exactly describes a kind of disaster that has no name in other languages?"),
        t("¿Cómo narrarías la última gran crisis colectiva a alguien que nacerá dentro de cincuenta años?", "How would you tell the story of the last great collective crisis to someone who will be born fifty years from now?"),
      ],
      starters: [t("Lo que nunca cuento es…", "What I never tell is…"), t("Supongo que la fascinación viene de…", "I suppose the fascination comes from…"), t("Le diría que, más que el hecho en sí,…", "I would tell them that, more than the event itself,…")],
    },
    {
      icon: "🧩", title: t("Contingencia y destino", "Contingency and destiny"),
      questions: [
        t("¿Qué desgracia tuya te negaste a interpretar como lección, porque buscarle sentido te parecía una forma de consuelo barato?", "Which misfortune of yours did you refuse to interpret as a lesson, because looking for meaning in it seemed like cheap consolation?"),
        t("¿Hasta qué punto es la frase «todo pasa por algo» una sabiduría o una manera de anestesiar el dolor?", "To what extent is the phrase \"everything happens for a reason\" wisdom or a way of numbing the pain?"),
        t("¿Qué cadena improbable de errores llevó a uno de los momentos decisivos de tu vida?", "What unlikely chain of mistakes led to one of the decisive moments of your life?"),
        t("¿Qué implicaría vivir aceptando de verdad que gran parte de lo que nos ocurre es fruto del azar?", "What would it mean to live truly accepting that much of what happens to us is the result of chance?"),
        t("¿Qué parte de tu identidad se construyó precisamente sobre algo que salió mal?", "What part of your identity was built precisely on something that went wrong?"),
      ],
      starters: [t("Me resisto a buscarle sentido porque…", "I refuse to look for meaning in it because…"), t("Esa frase consuela, pero también…", "That phrase comforts, but it also…"), t("Si lo aceptara de verdad,…", "If I really accepted it,…")],
    },
    {
      icon: "🏛️", title: t("Cuando falla todo un sistema", "When a whole system fails"),
      questions: [
        t("¿Qué catástrofe reciente te pareció menos un accidente que la consecuencia previsible de decisiones políticas?", "Which recent catastrophe seemed to you less an accident than the foreseeable consequence of political decisions?"),
        t("¿Qué responsabilidad individual nos queda cuando el colapso es estructural, como en la crisis climática?", "What individual responsibility do we have left when the collapse is structural, as in the climate crisis?"),
        t("¿Por qué las sociedades tardan tanto en reaccionar ante riesgos que los expertos llevan décadas anunciando?", "Why do societies take so long to react to risks that experts have been announcing for decades?"),
        t("¿Qué institución de tu país te inspiraría confianza en una emergencia grave, y cuál ninguna?", "Which institution in your country would inspire your trust in a serious emergency, and which none at all?"),
        t("¿Qué te revela de una sociedad la manera en que reparte las pérdidas después de un desastre?", "What does the way a society shares out the losses after a disaster reveal about it?"),
      ],
      starters: [t("Me pareció de todo menos un accidente:…", "It seemed anything but an accident to me:…"), t("Nos queda, como mínimo,…", "At the very least, we still have…"), t("Basta con ver quién paga los platos rotos para…", "You only have to see who pays for the damage to…")],
    },
    {
      icon: "🕊️", title: t("El perdón", "Forgiveness"),
      questions: [
        t("¿Qué ofensa has perdonado sin que nadie te pidiera perdón, y qué cambió en ti al hacerlo?", "What offence have you forgiven without anyone asking for forgiveness, and what changed in you when you did?"),
        t("¿Existen daños imperdonables, o el perdón depende más de quien perdona que de lo que se hizo?", "Is there unforgivable harm, or does forgiveness depend more on the one who forgives than on what was done?"),
        t("¿Qué te costaría más perdonarte a ti mismo o a ti misma, y por qué eres más severo o severa contigo?", "What would be hardest for you to forgive yourself for, and why are you harsher on yourself?"),
        t("¿Qué papel debería tener el perdón en una sociedad que sale de una tragedia provocada por otros?", "What role should forgiveness have in a society emerging from a tragedy caused by others?"),
        t("¿Qué diferencia hay entre perdonar, olvidar y reconciliarse, y cuál de las tres te resulta más difícil?", "What is the difference between forgiving, forgetting and reconciling, and which of the three do you find hardest?"),
      ],
      starters: [t("Perdoné sin que me lo pidieran y…", "I forgave without being asked and…"), t("Creo que hay cosas que…", "I think there are things that…"), t("Lo más difícil para mí es…", "The hardest thing for me is…")],
    },
    {
      icon: "🎭", title: t("La ironía del desastre", "The irony of disaster"),
      questions: [
        t("¿Qué situación tan absurdamente desastrosa viviste que, contada, nadie se la cree?", "What absurdly disastrous situation did you live through that nobody believes when you tell it?"),
        t("¿Qué tiene de liberador asumir que el día ya no tiene arreglo y dejarse llevar por el caos?", "What is liberating about accepting that the day can no longer be saved and letting yourself go with the chaos?"),
        t("¿Qué escritor, cineasta o comediante retrata mejor, a tu juicio, la dignidad ridícula del fracaso?", "Which writer, filmmaker or comedian best portrays, in your judgement, the ridiculous dignity of failure?"),
        t("¿Por qué hay culturas que hacen del pesimismo irónico una forma de resistencia cotidiana?", "Why do some cultures make ironic pessimism a form of everyday resistance?"),
        t("¿Qué refrán o expresión de tu entorno sobre la mala suerte te parece una obra maestra de la resignación?", "Which saying or expression about bad luck around you seems a masterpiece of resignation?"),
      ],
      starters: [t("Fue tan absurdo que…", "It was so absurd that…"), t("Hay algo liberador en…", "There is something liberating about…"), t("Esa expresión condensa…", "That expression sums up…")],
    },
    {
      icon: "🌄", title: t("Lo que queda en pie", "What is still standing"),
      questions: [
        t("¿Qué permanece intacto en ti después de todos los días que salieron mal?", "What remains intact in you after all the days that went wrong?"),
        t("¿A quién le debes no haberte derrumbado en el peor momento, y se lo has dicho alguna vez?", "Who do you owe not having fallen apart at the worst moment, and have you ever told them?"),
        t("¿Qué miedo dejaste de tener precisamente porque ya te pasó lo peor que imaginabas?", "What fear did you stop having precisely because the worst you imagined already happened to you?"),
        t("¿Qué le pedirías al día de mañana, sabiendo que también puede salir mal?", "What would you ask of tomorrow, knowing that it can also go wrong?"),
        t("¿Qué te gustaría que dijeran de cómo afrontaste tus desastres cuando ya no estés?", "What would you like people to say about how you faced your disasters when you are no longer here?"),
      ],
      starters: [t("Lo que sigue en pie es…", "What is still standing is…"), t("Se lo debo a…, aunque nunca…", "I owe it to…, although I never…"), t("Dejé de temer… cuando…", "I stopped fearing… when…")],
    },
  ],
};
