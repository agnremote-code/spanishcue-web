// Speed dating de personajes · B2: six people whose jobs force them to think
// about trust, fame, technology and risk. Their questions ask you to argue,
// nuance and tell what really happened. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Quinta noche de citas rápidas. Las seis personas de hoy viven de cosas delicadas: la mente, la política, la fama, la inteligencia artificial, el riesgo. Sus preguntas no buscan respuestas rápidas.", "Fifth speed-dating night. Today's six people make a living from delicate things: the mind, politics, fame, artificial intelligence, risk. Their questions aren't looking for quick answers."),
  categorias: [
    {
      icon: "🛋️", title: t("El doctor Salvatierra, psicólogo de famosos", "Dr Salvatierra, psychologist to the famous"),
      questions: [
        t("¿Qué emoción te cuesta más mostrar delante de otras personas y de dónde crees que viene eso?", "Which emotion do you find hardest to show in front of other people, and where do you think that comes from?"),
        t("¿Qué opinas de que tanta gente hable hoy de su terapia en redes sociales?", "What do you think of so many people talking about their therapy on social media today?"),
        t("¿Qué frase de alguien te hizo daño hace años y todavía te vuelve a la cabeza?", "What phrase from someone hurt you years ago and still comes back into your head?"),
        t("¿En qué momento de tu vida te habría venido bien pedir ayuda y no lo hiciste?", "At what moment of your life would it have been good to ask for help, and you didn't?"),
        t("¿Qué haces para desconectar cuando la ansiedad no te deja concentrarte?", "What do you do to switch off when anxiety won't let you concentrate?"),
      ],
      starters: [t("Me cuesta mostrar… quizás porque…", "I find it hard to show… perhaps because…"), t("Por un lado… pero por otro…", "On the one hand… but on the other…"), t("Me habría venido bien…", "It would have helped me to…")],
    },
    {
      icon: "🗳️", title: t("Nuria, concejala de un barrio que no la votó", "Nuria, councillor for a neighbourhood that didn't vote for her"),
      questions: [
        t("¿Qué problema concreto de tu barrio resolverías primero si mañana fueras alcalde o alcaldesa?", "What specific problem in your neighbourhood would you solve first if you were mayor tomorrow?"),
        t("¿Por qué crees que tanta gente joven no puede pagar un alquiler sin compartir piso?", "Why do you think so many young people can't pay rent without sharing a flat?"),
        t("¿Hasta qué punto te informas de política y qué fuentes te merecen confianza?", "To what extent do you keep up with politics, and which sources do you trust?"),
        t("¿Qué protesta, marcha o huelga recuerdas que cambiara algo de verdad?", "What protest, march or strike do you remember that really changed something?"),
        t("¿Qué estrategia usas en una sobremesa cuando un pariente defiende ideas que te indignan?", "What strategy do you use at a family meal when a relative defends ideas that outrage you?"),
      ],
      starters: [t("Empezaría por… porque…", "I would start with… because…"), t("Lo que nadie se atreve a decir es que…", "What nobody dares to say is that…"), t("Intento no… y en cambio…", "I try not to… and instead…")],
    },
    {
      icon: "📸", title: t("Joaquín, el influencer arrepentido", "Joaquín, the regretful influencer"),
      questions: [
        t("¿Qué publicaste alguna vez en redes de lo que te arrepientes, aunque sea un poco?", "What did you ever post on social media that you regret, even a little?"),
        t("¿Qué cuenta o creador sigues que de verdad te mejora la vida?", "Which account or creator do you follow that genuinely improves your life?"),
        t("¿Qué parte de tu vida nunca mostrarías aunque te pagaran muy bien?", "What part of your life would you never show even if you were paid very well?"),
        t("¿Qué pensarías si tus hijos o tus sobrinos quisieran ser influencers profesionales?", "What would you think if your children or nieces and nephews wanted to be professional influencers?"),
        t("¿Cómo cambió tu autoestima el hecho de compararte con vidas perfectas en la pantalla?", "How did comparing yourself with perfect lives on screen change your self-esteem?"),
      ],
      starters: [t("Me da un poco de vergüenza, pero…", "It's a bit embarrassing, but…"), t("Nunca mostraría… porque…", "I would never show… because…"), t("Antes me comparaba con…", "I used to compare myself with…")],
    },
    {
      icon: "🤖", title: t("Camila, la científica que entrena inteligencias artificiales", "Camila, the scientist who trains artificial intelligences"),
      questions: [
        t("¿Qué tarea de tu trabajo o de tus estudios ya haces con ayuda de una inteligencia artificial?", "What task in your work or studies do you already do with the help of an artificial intelligence?"),
        t("¿Dónde pondrías el límite: aceptarías que una IA escribiera tus mensajes de amor?", "Where would you draw the line: would you accept an AI writing your love messages?"),
        t("¿Qué trabajo de tu entorno crees que desaparecerá antes de diez años, y qué harías tú en ese lugar?", "Which job around you do you think will disappear within ten years, and what would you do in its place?"),
        t("¿Te fiarías de un diagnóstico médico hecho solo por una máquina? ¿Por qué?", "Would you trust a medical diagnosis made only by a machine? Why?"),
        t("¿Cómo sabes hoy si una foto, un audio o un video que te llega es falso?", "How do you know today whether a photo, audio or video you receive is fake?"),
      ],
      starters: [t("Ya la uso para…", "I already use it for…"), t("Mi límite está en…", "My limit is…"), t("Me fiaría siempre que…", "I would trust it as long as…")],
    },
    {
      icon: "🌊", title: t("Héctor, que sobrevivió tres días en una balsa", "Héctor, who survived three days on a raft"),
      questions: [
        t("¿Cuál ha sido el momento de más miedo físico de tu vida y cómo saliste de él?", "What has been the moment of greatest physical fear in your life, and how did you get out of it?"),
        t("¿Qué riesgo grande tomaste que salió mejor de lo que esperabas?", "What big risk did you take that turned out better than you expected?"),
        t("¿En qué situación descubriste que eras más fuerte de lo que creías?", "In what situation did you discover you were stronger than you thought?"),
        t("¿Qué cosas importantes dejarías de lado si supieras que te queda poco tiempo?", "What important things would you put aside if you knew you had little time left?"),
        t("¿Cuál es la aventura que siempre aplazas con excusas razonables?", "What adventure do you always put off with reasonable excuses?"),
      ],
      starters: [t("Fue la vez que…", "It was the time that…"), t("Nunca imaginé que…", "I never imagined that…"), t("Siempre digo que lo haré cuando…", "I always say I'll do it when…")],
    },
    {
      icon: "🌃", title: t("Después de la última campana", "After the last bell"),
      questions: [
        t("¿Qué persona de esta noche te obligó a replantearte algo que dabas por sentado?", "Which person tonight made you rethink something you took for granted?"),
        t("¿Qué te parece más atractivo en alguien: que tenga razón o que sepa cambiar de opinión?", "What do you find more attractive in someone: being right or knowing how to change their mind?"),
        t("¿Qué conversación de este año te dejó pensando varios días?", "Which conversation this year left you thinking for several days?"),
        t("¿Qué valor tuyo no negociarías nunca en una relación, aunque te enamoraras?", "Which of your values would you never negotiate in a relationship, even if you fell in love?"),
        t("¿Qué buena noticia del mundo de estos meses te devolvió un poco de esperanza?", "What good news from the world in recent months gave you back a little hope?"),
      ],
      starters: [t("Me hizo replantearme…", "It made me rethink…"), t("Para mí, lo innegociable es…", "For me, what is non-negotiable is…"), t("Me devolvió la esperanza que…", "It gave me back hope that…")],
    },
  ],
};
