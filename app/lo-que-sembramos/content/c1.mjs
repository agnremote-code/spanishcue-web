// Lo que sembramos · C1: nuanced debate on varied life topics. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para matizar y debatir: el legado, la meritocracia, la envidia, la memoria colectiva, la gratitud y el elogio de la lentitud.", "Six topics to nuance and debate: legacy, meritocracy, envy, collective memory, gratitude and in praise of slowness."),
  categorias: [
    {
      icon: "🌳", title: t("El legado", "Legacy"),
      questions: [
        t("¿Qué te gustaría que la gente dijera de ti cuando ya no estés?", "What would you like people to say about you when you're gone?"),
        t("¿Qué pesa más en el legado de una persona: lo que construyó o cómo trató a los demás?", "What weighs more in a person's legacy: what they built or how they treated others?"),
        t("¿Qué herencia invisible de tus abuelos sigue viva en tu manera de ser?", "Which invisible inheritance from your grandparents is still alive in the way you are?"),
        t("¿Por qué tantas personas sienten la necesidad de dejar huella antes de morir?", "Why do so many people feel the need to leave a mark before they die?"),
        t("¿Qué árbol estás plantando cuya sombra quizá nunca disfrutes?", "Which tree are you planting whose shade you may never enjoy?"),
      ],
      starters: [t("Me gustaría que dijeran que…", "I'd like them to say that…"), t("De mis abuelos heredé…", "From my grandparents I inherited…"), t("Quizá no lo vea, pero…", "I may not see it, but…")],
    },
    {
      icon: "🏅", title: t("La meritocracia", "Meritocracy"),
      questions: [
        t("¿Hasta qué punto tu situación actual se debe a tu esfuerzo y no a tus circunstancias?", "To what extent is your current situation due to your effort rather than your circumstances?"),
        t("¿Qué efectos tiene en una sociedad creer que cada uno tiene exactamente lo que merece?", "What effects does it have on a society to believe that everyone has exactly what they deserve?"),
        t("¿Qué ventaja de partida tuviste que otras personas no tuvieron?", "What head start did you have that other people didn't?"),
        t("¿Cómo debería medirse el mérito en un trabajo donde nadie ve los resultados?", "How should merit be measured in a job where nobody sees the results?"),
        t("¿Por qué nos cuesta tanto reconocer el papel de la suerte en nuestros logros?", "Why do we find it so hard to admit the role of luck in our achievements?"),
      ],
      starters: [t("En parte se debe a…", "Partly it's down to…"), t("Tuve la ventaja de…", "I had the advantage of…"), t("Reconocer la suerte cuesta porque…", "Admitting luck is hard because…")],
    },
    {
      icon: "🟢", title: t("La envidia", "Envy"),
      questions: [
        t("¿Qué te ha revelado sobre tus propios deseos la envidia que has sentido?", "What has the envy you've felt revealed to you about your own desires?"),
        t("¿En qué casos la envidia te ha empujado a mejorar en lugar de amargarte?", "In what cases has envy pushed you to improve instead of making you bitter?"),
        t("¿Cómo cambian las redes sociales lo que envidiamos de los demás?", "How do social networks change what we envy in others?"),
        t("¿Cómo reaccionas cuando notas que alguien te envidia?", "How do you react when you notice someone envies you?"),
        t("¿Por qué la envidia es el defecto que menos se confiesa?", "Why is envy the flaw people confess to least?"),
      ],
      starters: [t("Envidio a quien…", "I envy people who…"), t("Creo que la envidia sana…", "I think healthy envy…"), t("Cuando alguien me envidia…", "When someone envies me…")],
    },
    {
      icon: "🗿", title: t("La memoria colectiva", "Collective memory"),
      questions: [
        t("¿Qué episodio de la historia de tu país se recuerda de forma distinta según a quién preguntes?", "Which episode in your country's history is remembered differently depending on whom you ask?"),
        t("¿Qué debería hacer una sociedad con los monumentos a personajes que hoy considera indignos?", "What should a society do with monuments to figures it now considers unworthy?"),
        t("¿Qué recuerdo compartido une a tu generación de una forma que otras no entienden?", "Which shared memory unites your generation in a way others don't understand?"),
        t("¿Quién decide qué se enseña como historia en las escuelas?", "Who decides what is taught as history in schools?"),
        t("¿Qué riesgo corre un pueblo que prefiere olvidar a recordar lo que le duele?", "What risk does a people run that prefers forgetting to remembering what hurts?"),
      ],
      starters: [t("Según a quién preguntes…", "Depending on who you ask…"), t("Mi generación recuerda…", "My generation remembers…"), t("Olvidar tiene un precio porque…", "Forgetting has a price because…")],
    },
    {
      icon: "🙏", title: t("La gratitud", "Gratitude"),
      questions: [
        t("¿Qué gesto ajeno te marcó sin que nunca supieras cómo agradecerlo?", "Which gesture from someone else left its mark on you without you ever knowing how to thank them?"),
        t("¿Por qué solemos valorar las cosas cuando ya las hemos perdido?", "Why do we tend to value things only once we've lost them?"),
        t("¿Qué diferencia ves entre la gratitud sincera y la que se exige como deuda?", "What difference do you see between sincere gratitude and the kind demanded as a debt?"),
        t("¿Qué parte de tu vida cotidiana das por sentada sin darte cuenta?", "Which part of your daily life do you take for granted without noticing?"),
        t("¿Cómo cambia una relación cuando una de las partes deja de sentirse reconocida?", "How does a relationship change when one side stops feeling appreciated?"),
      ],
      starters: [t("Nunca le agradecí lo suficiente a…", "I never thanked … enough"), t("Doy por sentado que…", "I take it for granted that…"), t("Cuando alguien no se siente reconocido…", "When someone doesn't feel appreciated…")],
    },
    {
      icon: "🐌", title: t("El elogio de la lentitud", "In praise of slowness"),
      questions: [
        t("¿Qué actividad de tu vida se ha vuelto peor por hacerla demasiado rápido?", "Which activity in your life has got worse from doing it too fast?"),
        t("¿Por qué ir despacio se percibe a menudo como un lujo o como una falta de ambición?", "Why is going slowly often seen as a luxury or as a lack of ambition?"),
        t("¿Qué perdemos como sociedad cuando todo tiene que ser inmediato?", "What do we lose as a society when everything has to be instant?"),
        t("¿En qué momento de tu vida bajar el ritmo te salvó de algo?", "At what point in your life did slowing down save you from something?"),
        t("¿Qué cosas importantes solo pueden crecer con tiempo, por mucho que se intente acelerarlas?", "Which important things can only grow with time, however much we try to speed them up?"),
      ],
      starters: [t("Lo hago demasiado rápido y…", "I do it too fast and…"), t("Bajar el ritmo me ayudó a…", "Slowing down helped me…"), t("Hay cosas que necesitan tiempo, como…", "Some things need time, like…")],
    },
  ],
};
