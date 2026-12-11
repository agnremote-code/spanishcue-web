// El día que todo salió mal · C1: failure as culture, blame, public shame,
// chance and humour. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Hoy el desastre se mira con lupa. ¿Por qué nos avergüenza tanto fracasar? ¿Quién tiene la culpa cuando todo sale mal? ¿Qué pasa cuando tu peor día se vuelve viral? Elige una categoría y matiza.", "Today disaster is under the magnifying glass. Why are we so ashamed of failing? Who is to blame when everything goes wrong? What happens when your worst day goes viral? Choose a category and add nuance."),
  categorias: [
    {
      icon: "🏆", title: t("La cultura del éxito", "The culture of success"),
      questions: [
        t("¿Por qué crees que en tu cultura se oculta el fracaso mientras se exhiben los logros en cada red social?", "Why do you think failure is hidden in your culture while achievements are shown off on every social network?"),
        t("¿Qué fracaso tuyo nunca has contado en público y qué temes que pensarían de ti si lo hicieras?", "Which of your failures have you never told in public, and what do you fear people would think of you if you did?"),
        t("¿Qué opinas de los currículos de fracasos que algunos profesionales publican para normalizar el error?", "What do you think of the CVs of failures some professionals publish to normalise mistakes?"),
        t("¿Hasta qué punto la presión por rendir sin descanso es responsable del agotamiento de tu generación?", "To what extent is the pressure to perform non-stop responsible for your generation's burnout?"),
        t("¿Qué éxito ajeno te ha hecho sentir fracasado o fracasada sin que esa persona hiciera nada?", "Whose success has made you feel like a failure without that person doing anything?"),
      ],
      starters: [t("En mi cultura se tiende a…", "In my culture people tend to…"), t("Temo que me vieran como…", "I'm afraid they would see me as…"), t("Me parece un gesto valiente, aunque…", "It seems a brave gesture to me, although…")],
    },
    {
      icon: "⚖️", title: t("La culpa", "Guilt"),
      questions: [
        t("¿Cuándo cargaste con una culpa que, mirándolo con distancia, no te correspondía?", "When did you carry guilt that, looking back from a distance, wasn't yours to carry?"),
        t("¿Qué distingue un error honesto de una negligencia que merece consecuencias?", "What distinguishes an honest mistake from negligence that deserves consequences?"),
        t("¿Por qué tendemos a culpar a la víctima cuando a alguien le sale todo mal?", "Why do we tend to blame the victim when everything goes wrong for someone?"),
        t("¿Qué responsabilidad tienen los dirigentes cuando una catástrofe se pudo haber evitado?", "What responsibility do leaders have when a catastrophe could have been avoided?"),
        t("¿Qué haces con la culpa que no puedes reparar, porque la persona afectada ya no está?", "What do you do with guilt you can't make up for, because the person affected is no longer here?"),
      ],
      starters: [t("Durante años me culpé de…", "For years I blamed myself for…"), t("La frontera está, para mí, en…", "For me, the line lies in…"), t("Hay culpas con las que solo se puede…", "There is guilt that you can only…")],
    },
    {
      icon: "📱", title: t("Tu peor día, viral", "Your worst day, viral"),
      questions: [
        t("¿Qué harías si un video de tu peor momento se hiciera viral y millones de personas opinaran sobre ti?", "What would you do if a video of your worst moment went viral and millions of people gave their opinion about you?"),
        t("¿Qué te parece proporcionado y qué no en la humillación pública que sufren en internet algunas personas por un solo error?", "What seems proportionate and what doesn't in the public humiliation some people suffer online for a single mistake?"),
        t("¿Qué responsabilidad tienes tú cuando compartes el ridículo de un desconocido para reírte?", "What responsibility do you have when you share a stranger's embarrassment to laugh at it?"),
        t("¿Debería existir el derecho a que internet olvide lo peor que hiciste hace años?", "Should there be a right to have the internet forget the worst thing you did years ago?"),
        t("¿Qué caso de linchamiento digital te pareció justo al principio y luego injusto?", "Which case of online shaming seemed fair to you at first and then unfair?"),
      ],
      starters: [t("Lo primero sería…", "The first thing would be…"), t("Me parece desproporcionado que…", "It seems disproportionate to me that…"), t("Al principio pensé que…, pero después…", "At first I thought that…, but then…")],
    },
    {
      icon: "🎲", title: t("El azar", "Chance"),
      questions: [
        t("¿Qué decisión de tu vida dependió de un detalle tan pequeño que te da vértigo pensarlo?", "Which decision in your life depended on such a small detail that it makes you dizzy to think about it?"),
        t("¿Cuánto de lo que te ha salido bien se debe al mérito y cuánto a la suerte de dónde naciste?", "How much of what has gone well for you is due to merit, and how much to the luck of where you were born?"),
        t("¿Qué catástrofe evitaste por casualidad y cómo cambió tu manera de ver el destino?", "What catastrophe did you avoid by chance, and how did it change the way you see destiny?"),
        t("¿Por qué nos cuesta tanto aceptar que algunas cosas salen mal sin ningún motivo?", "Why is it so hard for us to accept that some things go wrong for no reason at all?"),
        t("¿Qué superstición familiar sigues respetando aunque no creas en ella?", "Which family superstition do you still respect even though you don't believe in it?"),
      ],
      starters: [t("Me da vértigo pensar que…", "It makes me dizzy to think that…"), t("Si soy honesto u honesta, la suerte…", "If I'm honest, luck…"), t("Nos cuesta aceptarlo porque…", "It's hard for us to accept because…")],
    },
    {
      icon: "🧠", title: t("La memoria del desastre", "The memory of disaster"),
      questions: [
        t("¿Qué día terrible de tu vida recuerdas con una nitidez que no tienen tus días felices?", "Which terrible day of your life do you remember with a sharpness your happy days don't have?"),
        t("¿Cómo ha ido cambiando el relato que te cuentas sobre aquel desastre con los años?", "How has the story you tell yourself about that disaster changed over the years?"),
        t("¿Qué catástrofe colectiva marcó a tu generación como el antes y el después?", "Which collective catastrophe marked your generation as the before and after?"),
        t("¿Qué recuerdo doloroso preferirías borrar si pudieras, y qué perderías al hacerlo?", "Which painful memory would you erase if you could, and what would you lose by doing so?"),
        t("¿Qué te enseñaron tus padres o tus abuelos sobre cómo sobrevivir a épocas terribles?", "What did your parents or grandparents teach you about how to survive terrible times?"),
      ],
      starters: [t("Lo recuerdo con una precisión que…", "I remember it with a precision that…"), t("Al principio me lo contaba como…; hoy…", "At first I told it to myself as…; today…"), t("Para mi generación, el antes y el después fue…", "For my generation, the before and after was…")],
    },
    {
      icon: "😂", title: t("Reírse del desastre", "Laughing at disaster"),
      questions: [
        t("¿Qué tragedia personal acabaste contando como chiste, y cuánto tardaste en poder hacerlo?", "What personal tragedy did you end up telling as a joke, and how long did it take before you could?"),
        t("¿Dónde está el límite del humor sobre catástrofes reales y quién debería ponerlo?", "Where is the limit of humour about real catastrophes, and who should set it?"),
        t("¿Qué humorista, serie o película te ayudó a reírte de algo que te dolía?", "Which comedian, series or film helped you laugh at something that hurt you?"),
        t("¿Por qué crees que en algunos funerales y velorios se ríe tanto?", "Why do you think people laugh so much at some funerals and wakes?"),
        t("¿Qué frase irónica de tu familia resume su manera de afrontar los golpes?", "What ironic phrase from your family sums up their way of facing hard blows?"),
      ],
      starters: [t("Tardé… en poder reírme de…", "It took me… to be able to laugh at…"), t("El límite lo pondría en…", "I would set the limit at…"), t("En mi familia siempre decimos…", "In my family we always say…")],
    },
  ],
};
