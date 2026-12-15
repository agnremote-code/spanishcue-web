// Lo que nos da miedo · A2: general life topics, open personal questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para contar experiencias: las películas de miedo, los pequeños accidentes, hacer amigos nuevos, hablar en público, las bodas y los gastos del mes.", "Six topics to share experiences: scary films, small accidents, making new friends, public speaking, weddings and monthly spending."),
  categorias: [
    {
      icon: "🎬", title: t("Películas de miedo", "Scary films"),
      questions: [
        t("¿Qué película de terror viste y todavía recuerdas con escalofríos?", "Which horror film did you watch that still gives you shivers?"),
        t("¿Por qué crees que a mucha gente le gusta pasar miedo en el cine?", "Why do you think many people like being scared at the cinema?"),
        t("¿Con quién veías películas de miedo cuando eras adolescente?", "Who did you watch scary films with when you were a teenager?"),
        t("¿Qué escena de una película te hizo taparte los ojos?", "Which film scene made you cover your eyes?"),
        t("¿Qué historia de fantasmas contaban en tu barrio o en tu familia?", "What ghost story did people tell in your neighbourhood or family?"),
      ],
      starters: [t("La película que más miedo me dio fue…", "The film that scared me most was…"), t("Creo que a la gente le gusta porque…", "I think people like it because…"), t("En mi familia contaban que…", "In my family they used to say that…")],
    },
    {
      icon: "🩹", title: t("Pequeños accidentes", "Small accidents"),
      questions: [
        t("¿Qué pequeño accidente doméstico te pasó y ahora te da risa?", "What small accident at home happened to you that makes you laugh now?"),
        t("¿Qué objeto rompiste sin querer en casa de otra persona?", "What did you break by accident in someone else's home?"),
        t("¿Cómo reaccionaste la última vez que te cortaste o te quemaste cocinando?", "How did you react the last time you cut or burned yourself cooking?"),
        t("¿Qué accidente tonto le pasó a alguien de tu familia en vacaciones?", "What silly accident happened to someone in your family on holiday?"),
        t("¿Qué haces ahora para evitar caídas o golpes que antes no hacías?", "What do you do now to avoid falls or bumps that you didn't do before?"),
      ],
      starters: [t("Una vez se me cayó…", "Once I dropped…"), t("Me corté cuando…", "I cut myself when…"), t("Ahora siempre…", "Now I always…")],
    },
    {
      icon: "🤝", title: t("Hacer amigos nuevos", "Making new friends"),
      questions: [
        t("¿Dónde conociste a la última persona que se convirtió en tu amigo?", "Where did you meet the last person who became your friend?"),
        t("¿Qué te resulta difícil cuando quieres hacer amigos de adulto?", "What do you find difficult when you want to make friends as an adult?"),
        t("¿Qué actividad recomendarías para conocer gente nueva en una ciudad?", "What activity would you recommend for meeting new people in a city?"),
        t("¿Qué señal te indica que una persona nueva puede ser tu amiga?", "What sign tells you that a new person could become your friend?"),
        t("¿Cómo empezó tu amistad más reciente?", "How did your most recent friendship start?"),
      ],
      starters: [t("La conocí en…", "I met her/him at…"), t("Me cuesta…", "I find it hard to…"), t("Yo recomendaría…", "I would recommend…")],
    },
    {
      icon: "🎤", title: t("Hablar en público", "Public speaking"),
      questions: [
        t("¿Qué sientes en el cuerpo cuando te toca hablar ante un público?", "What do you feel in your body when you have to speak in front of an audience?"),
        t("¿Qué presentación en público recuerdas, buena o mala?", "Which public presentation do you remember, good or bad?"),
        t("¿Qué consejo darías a alguien que tiene que dar un discurso?", "What advice would you give someone who has to give a speech?"),
        t("¿Qué persona de tu entorno habla en público con mucha seguridad?", "Who around you speaks in public with a lot of confidence?"),
        t("¿Qué haces los minutos antes de hablar en una reunión?", "What do you do in the minutes before speaking in a meeting?"),
      ],
      starters: [t("Cuando hablo en público, siento…", "When I speak in public, I feel…"), t("Recuerdo una vez que…", "I remember once when…"), t("Le diría que…", "I would tell them to…")],
    },
    {
      icon: "💒", title: t("Las bodas", "Weddings"),
      questions: [
        t("¿Qué boda te hizo reír de principio a fin?", "Which wedding made you laugh from start to finish?"),
        t("¿Qué costumbre de las bodas de tu país te parece rara?", "Which wedding custom in your country seems strange to you?"),
        t("¿Qué detalle no puede faltar en una buena boda, según tú?", "What detail can't be missing from a good wedding, in your opinion?"),
        t("¿Qué pasó en alguna boda que nadie olvida?", "What happened at a wedding that nobody forgets?"),
        t("¿Prefieres una boda grande o una boda pequeña con poca gente?", "Do you prefer a big wedding or a small one with few people?"),
      ],
      starters: [t("La boda más divertida fue…", "The funniest wedding was…"), t("En mi país es normal…", "In my country it's normal to…"), t("Para mí no puede faltar…", "For me there has to be…")],
    },
    {
      icon: "🧾", title: t("Los gastos del mes", "Monthly spending"),
      questions: [
        t("¿En qué gastas más dinero cada mes sin darte cuenta?", "What do you spend most money on each month without noticing?"),
        t("¿Qué gasto pequeño te da mucha alegría?", "What small expense gives you a lot of joy?"),
        t("¿Cómo organizas tus gastos: con una aplicación, en papel o de memoria?", "How do you organise your spending: with an app, on paper or from memory?"),
        t("¿Qué cosa compraste el mes pasado y no usaste?", "What did you buy last month and not use?"),
        t("¿Qué gasto fijo te gustaría eliminar de tu vida?", "Which fixed expense would you like to remove from your life?"),
      ],
      starters: [t("Gasto mucho en…", "I spend a lot on…"), t("Me da alegría comprar…", "Buying … makes me happy"), t("Me gustaría dejar de pagar…", "I'd like to stop paying for…")],
    },
  ],
};
