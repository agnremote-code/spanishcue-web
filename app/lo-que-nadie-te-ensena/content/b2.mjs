// Lo que nadie te enseña · B2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para debatir: aprender a perder, la ansiedad, la amabilidad con desconocidos, las promesas, la meritocracia y los jefes. Argumentas, matizas y cuentas experiencias.", "Six topics to debate: learning to lose, anxiety, kindness to strangers, promises, meritocracy and bosses. You argue, add nuance and share experiences."),
  categorias: [
    {
      icon: "🎲", title: t("Aprender a perder", "Learning to lose"),
      questions: [
        t("¿Qué derrota de tu vida te enseñó más que cualquier victoria?", "Which defeat in your life taught you more than any victory?"),
        t("¿Por qué a tantos adultos les sigue costando perder aunque sea un juego tonto?", "Why do so many adults still find it hard to lose, even at a silly game?"),
        t("¿Cómo se le enseña a un niño a perder sin que deje de intentarlo?", "How do you teach a child to lose without them giving up trying?"),
        t("¿Qué diferencia hay entre rendirse a tiempo y abandonar por miedo?", "What's the difference between giving up in time and quitting out of fear?"),
        t("¿Qué oportunidad perdida te dolió al principio y luego resultó ser una suerte?", "Which missed opportunity hurt at first and later turned out to be lucky?"),
      ],
      starters: [t("Esa derrota me enseñó…", "That defeat taught me…"), t("Rendirse a tiempo es…", "Giving up in time is…"), t("Al final resultó que…", "In the end it turned out that…")],
    },
    {
      icon: "🌀", title: t("La ansiedad", "Anxiety"),
      questions: [
        t("¿Qué situaciones cotidianas te ponen más nervioso de lo que deberían?", "Which everyday situations make you more nervous than they should?"),
        t("¿Por qué crees que hoy se habla tanto de ansiedad entre los jóvenes?", "Why do you think anxiety among young people is talked about so much today?"),
        t("¿Qué haces cuando tu cabeza no para de dar vueltas a un problema por la noche?", "What do you do when your head won't stop going round a problem at night?"),
        t("¿Qué frase bienintencionada empeora las cosas cuando alguien está agobiado?", "Which well-meant phrase makes things worse when someone is overwhelmed?"),
        t("¿Qué le pedirías a una empresa para cuidar la salud emocional de su equipo?", "What would you ask a company to do to look after its team's emotional health?"),
      ],
      starters: [t("Me pone nervioso…", "What makes me nervous is…"), t("Por la noche intento…", "At night I try to…"), t("Una empresa debería…", "A company should…")],
    },
    {
      icon: "🫶", title: t("La amabilidad con desconocidos", "Kindness to strangers"),
      questions: [
        t("¿Qué gesto amable de un desconocido te cambió un día entero?", "Which kind gesture from a stranger changed a whole day for you?"),
        t("¿Por qué en algunas ciudades la gente se saluda y en otras ni se mira?", "Why do people greet each other in some cities and don't even look at each other in others?"),
        t("¿Hasta dónde llegarías para ayudar a alguien que no conoces en la calle?", "How far would you go to help someone you don't know in the street?"),
        t("¿Qué opinas de quienes graban sus buenas acciones para subirlas a internet?", "What do you think of people who film their good deeds to post them online?"),
        t("¿Qué pequeño gesto de cortesía se está perdiendo y te gustaría recuperar?", "Which small act of courtesy is being lost that you'd like to bring back?"),
      ],
      starters: [t("Un desconocido una vez…", "A stranger once…"), t("Yo llegaría hasta…", "I'd go as far as…"), t("Me gustaría recuperar…", "I'd like to bring back…")],
    },
    {
      icon: "🤞", title: t("Las promesas", "Promises"),
      questions: [
        t("¿Cómo cambió tu confianza en alguien después de una promesa rota?", "How did your trust in someone change after a broken promise?"),
        t("¿Qué promesa te hiciste a ti mismo hace años y sigues cumpliendo?", "Which promise did you make to yourself years ago that you still keep?"),
        t("¿Cuándo está justificado romper una promesa que hiciste de buena fe?", "When is it justified to break a promise you made in good faith?"),
        t("¿Por qué creemos menos en las promesas de los políticos que en las de un amigo?", "Why do we believe politicians' promises less than a friend's?"),
        t("¿Qué valor tiene hoy una palabra dada sin nada firmado?", "What value does a given word have today with nothing signed?"),
      ],
      starters: [t("Desde aquella promesa rota…", "Since that broken promise…"), t("Romper una promesa está bien si…", "Breaking a promise is fine if…"), t("Hoy la palabra…", "Today your word…")],
    },
    {
      icon: "🪜", title: t("La meritocracia", "Meritocracy"),
      questions: [
        t("¿Hasta qué punto tu situación actual depende de tu esfuerzo y no de dónde naciste?", "To what extent does your current situation depend on your effort and not on where you were born?"),
        t("¿Qué ventaja invisible tuviste en la vida que otros no tuvieron?", "Which invisible advantage did you have in life that others didn't?"),
        t("¿Por qué el discurso de que con esfuerzo todo se consigue puede hacer daño?", "Why can the message that effort gets you everything be harmful?"),
        t("¿Qué peso deberían tener los contactos al conseguir un buen puesto?", "How much weight should connections have in getting a good job?"),
        t("¿Qué historia real de superación te parece inspiradora y no un cuento?", "Which real story of overcoming adversity seems inspiring to you rather than a fairy tale?"),
      ],
      starters: [t("En mi caso, el esfuerzo…", "In my case, effort…"), t("Tuve la ventaja de…", "I had the advantage of…"), t("Los contactos deberían…", "Connections should…")],
    },
    {
      icon: "👔", title: t("Los jefes", "Bosses"),
      questions: [
        t("¿Qué hizo el mejor jefe que tuviste para ganarse la confianza de todo el equipo?", "What did the best boss you had do to earn the whole team's trust?"),
        t("¿Qué error de un mal jefe te prometiste no repetir nunca?", "Which mistake of a bad boss did you promise yourself never to repeat?"),
        t("¿Por qué muchos buenos profesionales se convierten en jefes mediocres?", "Why do many good professionals become mediocre bosses?"),
        t("¿Qué cualidad valoras más en alguien que te dirige: cercanía o claridad?", "Which quality do you value more in someone who manages you: closeness or clarity?"),
        t("¿Cómo le dirías a tu jefe que una decisión suya es un error?", "How would you tell your boss that a decision of theirs is a mistake?"),
      ],
      starters: [t("El mejor jefe que tuve…", "The best boss I had…"), t("Valoro más…", "I value … more"), t("Le diría con respeto que…", "I'd tell them respectfully that…")],
    },
  ],
};
