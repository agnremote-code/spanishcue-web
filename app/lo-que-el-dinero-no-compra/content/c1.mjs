// Lo que el dinero no compra · C1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para pensar en profundidad: lo que no tiene precio, el poder, el perdón, la belleza, la privacidad y la envidia. Defiendes posturas, matizas y das ejemplos propios.", "Six topics to think about in depth: what is priceless, power, forgiveness, beauty, privacy and envy. You defend positions, add nuance and give your own examples."),
  categorias: [
    {
      icon: "🏷️", title: t("Lo que no tiene precio", "What is priceless"),
      questions: [
        t("¿Qué cosas que antes eran gratis se han convertido en un negocio en los últimos años?", "What things that used to be free have become a business in recent years?"),
        t("¿Dónde pondrías el límite entre lo que se puede vender y lo que no debería venderse nunca?", "Where would you draw the line between what can be sold and what should never be sold?"),
        t("¿Qué relación personal se resintió porque alguien le puso precio a un favor?", "Which personal relationship suffered because someone put a price on a favour?"),
        t("¿Por qué nos cuesta tanto valorar lo que no nos cuesta nada?", "Why do we find it so hard to value what costs us nothing?"),
        t("¿Qué experiencia de tu vida no cambiarías por ninguna cantidad de dinero?", "What experience in your life would you not trade for any amount of money?"),
      ],
      starters: [t("Antes era gratis y ahora…", "It used to be free and now…"), t("Pondría el límite en…", "I would draw the line at…"), t("No la cambiaría porque…", "I wouldn't trade it because…")],
    },
    {
      icon: "👑", title: t("El poder", "Power"),
      questions: [
        t("¿Qué le pasa a una persona normal cuando de repente tiene poder sobre otros?", "What happens to an ordinary person when they suddenly have power over others?"),
        t("¿Qué jefe o líder ejerció su autoridad de una forma que todavía admiras?", "Which boss or leader exercised their authority in a way you still admire?"),
        t("¿Qué pequeños poderes cotidianos se usan a veces para humillar a la gente?", "What small everyday powers are sometimes used to humiliate people?"),
        t("¿Por qué tantas personas prefieren obedecer antes que asumir responsabilidades?", "Why do so many people prefer to obey rather than take on responsibility?"),
        t("¿Qué límites pondrías al poder de las grandes empresas tecnológicas?", "What limits would you put on the power of big tech companies?"),
      ],
      starters: [t("El poder cambia a la gente porque…", "Power changes people because…"), t("Admiro cómo…", "I admire how…"), t("Pondría límites a…", "I would put limits on…")],
    },
    {
      icon: "🕊️", title: t("El perdón", "Forgiveness"),
      questions: [
        t("¿Qué te ayudó a soltar el rencor hacia alguien que te hizo daño?", "What helped you let go of resentment towards someone who hurt you?"),
        t("¿Qué tiene que pasar para que vuelvas a confiar en alguien a quien perdonaste?", "What has to happen for you to trust someone you forgave again?"),
        t("¿Qué diferencia ves entre perdonar y olvidar lo que pasó?", "What difference do you see between forgiving and forgetting what happened?"),
        t("¿Cuándo pedir perdón te resultó más difícil que recibir una disculpa?", "When was apologising harder for you than receiving an apology?"),
        t("¿Qué crímenes o errores crees que una sociedad no debería perdonar nunca?", "What crimes or mistakes do you think a society should never forgive?"),
      ],
      starters: [t("Me ayudó a soltarlo…", "What helped me let it go…"), t("Perdonar no es…", "Forgiving isn't…"), t("Pedir perdón me costó cuando…", "Apologising was hard for me when…")],
    },
    {
      icon: "🌸", title: t("La belleza", "Beauty"),
      questions: [
        t("¿Qué cosa considerada fea te parece profundamente bella?", "What thing considered ugly seems deeply beautiful to you?"),
        t("¿Cómo ha cambiado tu idea de la belleza física desde la adolescencia?", "How has your idea of physical beauty changed since your teens?"),
        t("¿Qué presión estética sientes que te impone tu entorno o tu cultura?", "What aesthetic pressure do you feel your surroundings or your culture put on you?"),
        t("¿Por qué la gente atractiva recibe un trato distinto en el trabajo?", "Why do attractive people get treated differently at work?"),
        t("¿Qué lugar te conmovió tanto por su belleza que te quedaste sin palabras?", "Which place moved you so much with its beauty that you were left speechless?"),
      ],
      starters: [t("A mí me parece bello…", "I find … beautiful."), t("Antes pensaba que…", "I used to think that…"), t("Me quedé sin palabras en…", "I was left speechless in…")],
    },
    {
      icon: "🔒", title: t("La privacidad", "Privacy"),
      questions: [
        t("¿Qué información tuya regalas a las aplicaciones sin pensarlo dos veces?", "What information about yourself do you give to apps without thinking twice?"),
        t("¿Qué parte de tu vida no compartirías jamás con tus compañeros de trabajo?", "What part of your life would you never share with your co-workers?"),
        t("¿Hasta dónde tienen derecho los padres a vigilar el móvil de sus hijos adolescentes?", "How far do parents have the right to monitor their teenage children's phones?"),
        t("¿Por qué decimos que nos importa la privacidad y luego la vendemos por comodidad?", "Why do we say privacy matters to us and then sell it for convenience?"),
        t("¿Qué secreto familiar descubriste tarde y cómo te afectó?", "What family secret did you discover late, and how did it affect you?"),
      ],
      starters: [t("Regalo mis datos cuando…", "I give away my data when…"), t("Nunca compartiría…", "I would never share…"), t("Los padres deberían…", "Parents should…")],
    },
    {
      icon: "🍋", title: t("La envidia", "Envy"),
      questions: [
        t("¿Qué envidia sentiste alguna vez y te avergonzó reconocer?", "What envy did you once feel that you were ashamed to admit?"),
        t("¿Qué distingue la envidia sana de la que destruye una relación?", "What distinguishes healthy envy from the kind that destroys a relationship?"),
        t("¿Cómo alimentan las redes sociales la comparación constante con los demás?", "How does social media feed constant comparison with others?"),
        t("¿Qué logro ajeno te inspiró en lugar de hacerte sentir peor?", "Whose achievement inspired you instead of making you feel worse?"),
        t("¿Por qué celebrar el éxito de un amigo a veces cuesta más que consolarlo?", "Why is celebrating a friend's success sometimes harder than comforting them?"),
      ],
      starters: [t("Me dio envidia…", "I was envious of…"), t("La envidia sana…", "Healthy envy…"), t("Me inspiró…", "I was inspired by…")],
    },
  ],
};
