// Entrenador personal · B1: getting fit is really about life. Habits, excuses,
// the body and self-esteem, social media comparison, food and pleasure, and the
// classic round as personal trainer: affirmative and negative imperative. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Estar en forma no es solo cosa del gimnasio: tiene que ver con los hábitos, las excusas, el espejo y lo que vemos en las redes. Hoy opinas, das consejos y, al final, te pones el silbato.", "Being fit isn't just about the gym: it has to do with habits, excuses, the mirror and what we see on social media. Today you give opinions and advice and, at the end, you put on the whistle."),
  categorias: [
    {
      icon: "🌱", title: t("Cambiar de hábitos", "Changing habits"),
      questions: [
        t("¿Qué hábito cambiarías mañana mismo si fuera fácil?", "What habit would you change tomorrow if it were easy?"),
        t("¿Por qué crees que nos cuesta tanto cumplir los propósitos de Año Nuevo?", "Why do you think it's so hard for us to keep New Year's resolutions?"),
        t("¿Qué cambio pequeño en tu rutina tuvo un efecto grande en tu vida?", "What small change in your routine had a big effect on your life?"),
        t("¿Qué le aconsejarías a alguien que quiere empezar de cero en cualquier cosa?", "What would you advise someone who wants to start from scratch at anything?"),
        t("¿Qué parte de tu día te gustaría vivir de otra manera?", "Which part of your day would you like to live differently?"),
      ],
      starters: [t("Si fuera fácil, cambiaría…", "If it were easy, I would change…"), t("Nos cuesta porque…", "It's hard for us because…"), t("Le aconsejaría que…", "I would advise them to…")],
    },
    {
      icon: "🛋️", title: t("Excusas perfectas", "Perfect excuses"),
      questions: [
        t("¿Qué excusa usas más para no hacer algo que sabes que te conviene?", "What excuse do you use most for not doing something you know is good for you?"),
        t("¿Qué excusa de otra persona te pareció la más creativa?", "Whose excuse seemed the most creative to you?"),
        t("¿Qué te motiva más: el miedo, el placer o la mirada de los demás?", "What motivates you more: fear, pleasure or how others see you?"),
        t("¿Qué harías si un amigo cancelara siempre los planes a último momento?", "What would you do if a friend always cancelled plans at the last minute?"),
        t("¿Por qué crees que pagamos cosas que después no usamos, como gimnasios o cursos?", "Why do you think we pay for things we then don't use, like gyms or courses?"),
      ],
      starters: [t("Mi excusa favorita es…", "My favourite excuse is…"), t("Lo que más me motiva es…", "What motivates me most is…"), t("Creo que pagamos porque…", "I think we pay because…")],
    },
    {
      icon: "🪞", title: t("El cuerpo y yo", "My body and me"),
      questions: [
        t("¿Cómo es tu relación con el espejo: amigo, enemigo o indiferente?", "What is your relationship with the mirror like: friend, enemy or indifferent?"),
        t("¿Qué parte de tu cuerpo agradeces más y por qué?", "Which part of your body are you most grateful for, and why?"),
        t("¿Cómo cambió tu forma de ver tu cuerpo desde la adolescencia?", "How has the way you see your body changed since your teens?"),
        t("¿Qué comentario sobre el físico de alguien te parece fuera de lugar?", "What comment about someone's looks seems out of place to you?"),
        t("¿Qué significa para ti sentirte bien en tu propia piel?", "What does feeling comfortable in your own skin mean to you?"),
      ],
      starters: [t("Con el espejo me llevo…", "With the mirror I get on…"), t("Agradezco mucho…", "I'm very grateful for…"), t("Para mí, sentirse bien es…", "For me, feeling good is…")],
    },
    {
      icon: "🤳", title: t("Vidas perfectas en las redes", "Perfect lives on social media"),
      questions: [
        t("¿Qué tipo de publicaciones te hacen sentir peor contigo mismo?", "What kind of posts make you feel worse about yourself?"),
        t("¿Qué persona de internet te inspira de verdad a cambiar algo de tu vida?", "Which person online really inspires you to change something in your life?"),
        t("¿Cómo afectan los filtros a la imagen que tenemos de nosotros mismos?", "How do filters affect the image we have of ourselves?"),
        t("¿Qué parte de tu vida no compartirías nunca en las redes?", "What part of your life would you never share on social media?"),
        t("¿Por qué crees que los retos de internet se hacen virales tan rápido?", "Why do you think internet challenges go viral so quickly?"),
      ],
      starters: [t("Me siento peor cuando veo…", "I feel worse when I see…"), t("Me inspira… porque…", "… inspires me because…"), t("Nunca compartiría…", "I would never share…")],
    },
    {
      icon: "🥑", title: t("Comer, disfrutar, cuidarse", "Eating, enjoying, looking after yourself"),
      questions: [
        t("¿Qué significa para ti comer bien en una semana normal?", "What does eating well mean to you in a normal week?"),
        t("¿Qué comida asocias con un momento feliz de tu vida?", "What food do you associate with a happy moment in your life?"),
        t("¿Qué opinas de la gente que cuenta cada caloría con una aplicación?", "What do you think of people who count every calorie with an app?"),
        t("¿Qué costumbre de comida de tu familia te gustaría conservar siempre?", "Which food custom in your family would you like to keep forever?"),
        t("¿Qué le dirías a alguien que se siente culpable por comerse un postre?", "What would you say to someone who feels guilty about eating a dessert?"),
      ],
      starters: [t("Para mí, comer bien es…", "For me, eating well is…"), t("Esa comida me recuerda…", "That food reminds me of…"), t("Le diría que…", "I would tell them that…")],
    },
    {
      icon: "📣", title: t("Modo entrenador personal", "Personal trainer mode"),
      questions: [
        t("¿Qué órdenes le das a un amigo que no puede dejar el móvil por la noche?", "What orders do you give a friend who can't put their phone down at night?"),
        t("¿Cómo corriges a alguien que hace algo mal sin desanimarlo?", "How do you correct someone who does something wrong without discouraging them?"),
        t("¿Qué cinco cosas le prohíbes a alguien la noche antes de una entrevista importante?", "What five things do you forbid someone the night before an important interview?"),
        t("¿Qué plan de tres días le preparas a alguien que quiere tener más energía?", "What three-day plan do you prepare for someone who wants more energy?"),
        t("¿Qué le contestas a alguien que dice «hoy no tengo ganas de nada»?", "What do you answer someone who says \"today I don't feel like doing anything\"?"),
      ],
      starters: [t("Primero, apaga…", "First, switch off…"), t("No te preocupes, pero…", "Don't worry, but…"), t("¡Vamos, no te rindas…!", "Come on, don't give up…!")],
    },
  ],
};
