// Lo que de verdad importa · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Hoy hablas de lo importante: tu tiempo, tu gente, lo que te hace feliz y lo que quieres cambiar.", "Today you talk about what matters: your time, your people, what makes you happy and what you want to change."),
  categorias: [
    {
      icon: "⏰", title: t("Mi tiempo", "My time"),
      questions: [
        t("¿Para qué te falta tiempo esta semana?", "What do you not have time for this week?"),
        t("¿Qué persona merece más horas de tu semana?", "Which person deserves more hours of your week?"),
        t("¿En qué momentos sientes que el día es corto?", "At what moments do you feel the day is short?"),
        t("¿Qué ratito de la semana guardas para ti?", "What little moment of the week do you keep for yourself?"),
        t("¿Qué hora del día es tu hora de pensar?", "Which hour of the day is your thinking time?"),
      ],
      starters: [t("No tengo tiempo para…", "I have no time for…"), t("Quiero más tiempo con…", "I want more time with…"), t("Solo para mí es…", "Only for me is…")],
    },
    {
      icon: "🫶", title: t("Mi gente", "My people"),
      questions: [
        t("¿Quién entiende tus silencios?", "Who understands your silences?"),
        t("¿Qué persona te cuida sin decirlo?", "Which person takes care of you without saying it?"),
        t("¿A quién le dices gracias poco?", "Who do you rarely say thank you to?"),
        t("¿Qué persona lejana extrañas hoy?", "Which faraway person do you miss today?"),
        t("¿Al lado de quién puedes ser tú sin miedo?", "Next to whom can you be yourself without fear?"),
      ],
      starters: [t("Me conoce…", "… knows me"), t("Extraño a…", "I miss…"), t("Me río con…", "I laugh with…")],
    },
    {
      icon: "😊", title: t("Lo que me hace feliz", "What makes me happy"),
      questions: [
        t("¿Qué cosa gratis te hace muy feliz?", "What free thing makes you very happy?"),
        t("¿Qué pequeño momento de esta semana guardas en el corazón?", "What small moment of this week do you keep in your heart?"),
        t("¿Qué te pone contento en un día malo?", "What cheers you up on a bad day?"),
        t("¿Qué palabra describe tu felicidad?", "Which word describes your happiness?"),
        t("¿Qué cosa simple te hace sentir rico o rica?", "What simple thing makes you feel rich?"),
      ],
      starters: [t("Me hace feliz…", "… makes me happy"), t("Ayer…", "Yesterday…"), t("Me siento rico o rica cuando…", "I feel rich when…")],
    },
    {
      icon: "💼", title: t("Trabajo y estudios", "Work and studies"),
      questions: [
        t("¿Qué parte de tu esfuerzo diario te da orgullo?", "Which part of your daily effort makes you proud?"),
        t("¿Qué trabajo admiras aunque no es para ti?", "Which job do you admire even if it is not for you?"),
        t("¿Qué te enseña tu trabajo sobre la vida?", "What does your job teach you about life?"),
        t("¿Qué te cansa más: el trabajo o la gente?", "What tires you more: work or people?"),
        t("¿Cuál es el motivo real detrás de tu esfuerzo diario?", "What is the real reason behind your daily effort?"),
      ],
      starters: [t("Me gusta…", "I like…"), t("Admiro a los…", "I admire…"), t("Trabajo para…", "I work for…")],
    },
    {
      icon: "🌧️", title: t("Mis miedos", "My fears"),
      questions: [
        t("¿Qué te da un poco de miedo hoy?", "What scares you a little today?"),
        t("¿Qué miedo tenías de pequeño y ya perdiste?", "What fear did you have as a child that you have lost?"),
        t("¿Quién te da valor cuando tienes miedo?", "Who gives you courage when you are scared?"),
        t("¿Qué sueño grande te da un poco de vértigo?", "What big dream makes you a little dizzy?"),
        t("¿Qué palabras te calman en un momento difícil?", "What words calm you down at a difficult moment?"),
      ],
      starters: [t("Me da miedo…", "… scares me"), t("Ya no tengo miedo de…", "I am not afraid of … anymore"), t("Cuando estoy nervioso o nerviosa…", "When I am nervous…")],
    },
    {
      icon: "🌱", title: t("Mis cambios", "My changes"),
      questions: [
        t("¿Qué es distinto en tu vida desde enero?", "What is different in your life since January?"),
        t("¿Qué quieres cambiar mañana mismo?", "What do you want to change tomorrow?"),
        t("¿Qué hábito nuevo te gusta mucho?", "Which new habit do you like a lot?"),
        t("¿Qué opinión tuya es nueva este año?", "Which opinion of yours is new this year?"),
        t("¿Qué cosa de ti nunca va a cambiar?", "What about you is never going to change?"),
      ],
      starters: [t("Este año…", "This year…"), t("Quiero cambiar…", "I want to change…"), t("Nunca va a cambiar…", "… is never going to change")],
    },
  ],
};
