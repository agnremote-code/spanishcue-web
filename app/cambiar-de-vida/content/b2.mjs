// Cambiar de vida · B2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para debatir: reinventarse, la salud mental, la confianza, las tradiciones, las noticias y la mesa compartida. Argumentas, matizas y cuentas experiencias.", "Six topics to debate: reinventing yourself, mental health, trust, traditions, the news and sharing a table. You argue, add nuance and share experiences."),
  categorias: [
    {
      icon: "🔁", title: t("Reinventarse", "Reinventing yourself"),
      questions: [
        t("¿A qué edad crees que ya es tarde para cambiar de profesión, si es que existe esa edad?", "At what age do you think it's too late to change profession, if such an age exists?"),
        t("¿Qué parte de tu identidad no cambiarías aunque empezaras de nuevo en otro lugar?", "What part of your identity would you not change even if you started again somewhere else?"),
        t("¿Qué decisión mínima de hace años te llevó a la vida que tienes hoy?", "What tiny decision years ago led you to the life you have today?"),
        t("¿Por qué algunas personas solo cambian después de una crisis?", "Why do some people only change after a crisis?"),
        t("¿Qué versión de ti mismo dejaste atrás y no extrañas?", "Which version of yourself did you leave behind and not miss?"),
      ],
      starters: [t("Nunca es tarde para…", "It's never too late to…"), t("No cambiaría…", "I wouldn't change…"), t("Todo empezó cuando…", "It all started when…")],
    },
    {
      icon: "🫀", title: t("La salud mental", "Mental health"),
      questions: [
        t("¿Por qué buscar ayuda emocional todavía se ve como debilidad en algunos lugares?", "Why is seeking emotional help still seen as weakness in some places?"),
        t("¿Qué señales te avisan de que estás al límite?", "What signs warn you that you are at your limit?"),
        t("¿Qué hábito cuida tu cabeza más que cualquier consejo?", "What habit looks after your mind better than any advice?"),
        t("¿Cómo acompañas a alguien que está pasando un mal momento sin agobiarlo?", "How do you support someone going through a bad time without overwhelming them?"),
        t("¿Qué responsabilidad tienen las empresas en el bienestar emocional de su gente?", "What responsibility do companies have for their people's emotional wellbeing?"),
      ],
      starters: [t("Se ve como debilidad porque…", "It's seen as weakness because…"), t("Sé que estoy al límite cuando…", "I know I'm at my limit when…"), t("Las empresas deberían…", "Companies should…")],
    },
    {
      icon: "🤝", title: t("La confianza", "Trust"),
      questions: [
        t("¿Confías en la gente hasta que te demuestra lo contrario, o al revés?", "Do you trust people until they prove otherwise, or the other way round?"),
        t("¿Qué hace falta para recuperar la confianza después de una traición?", "What does it take to rebuild trust after a betrayal?"),
        t("¿En quién confiarías tus llaves, tus secretos y tu dinero?", "Who would you trust with your keys, your secrets and your money?"),
        t("¿Qué gesto de un desconocido te hizo confiar más en la gente?", "What gesture from a stranger made you trust people more?"),
        t("¿Por qué la confianza en las instituciones está tan baja en muchos países?", "Why is trust in institutions so low in many countries?"),
      ],
      starters: [t("Yo confío…", "I trust…"), t("Para recuperar la confianza…", "To rebuild trust…"), t("Un desconocido una vez…", "A stranger once…")],
    },
    {
      icon: "🏮", title: t("Las tradiciones", "Traditions"),
      questions: [
        t("¿Qué tradición familiar mantienes aunque ya no sepas bien su origen?", "Which family tradition do you keep even though you no longer really know its origin?"),
        t("¿Qué tradición de tu cultura dejarías desaparecer sin pena?", "Which tradition of your culture would you let disappear without regret?"),
        t("¿Qué costumbre nueva inventaste con tu familia o tus amigos?", "What new custom did you invent with your family or friends?"),
        t("¿Qué tradición cambiarías para adaptarla a la vida de hoy?", "Which tradition would you change to adapt it to today's life?"),
        t("¿Qué tradición de otra cultura adoptaste como propia?", "Which tradition from another culture did you adopt as your own?"),
      ],
      starters: [t("En mi familia siempre…", "In my family we always…"), t("Dejaría desaparecer…", "I would let … disappear."), t("Adopté…", "I adopted…")],
    },
    {
      icon: "📰", title: t("Las noticias", "The news"),
      questions: [
        t("¿Cómo decides qué noticias creer y cuáles no?", "How do you decide which news to believe and which not?"),
        t("¿Qué noticia de los últimos años te cambió la forma de ver el mundo?", "What news story of recent years changed the way you see the world?"),
        t("¿Estar siempre informado te hace sentir mejor o peor?", "Does always being informed make you feel better or worse?"),
        t("¿Qué tema importante crees que los medios ignoran?", "What important topic do you think the media ignore?"),
        t("¿Dejarías de leer noticias durante un mes? ¿Qué ganarías y qué perderías?", "Would you stop reading the news for a month? What would you gain and lose?"),
      ],
      starters: [t("Me fío de…", "I trust…"), t("Una noticia que me cambió…", "A news story that changed me…"), t("Los medios ignoran…", "The media ignore…")],
    },
    {
      icon: "🍽️", title: t("La mesa compartida", "Sharing a table"),
      questions: [
        t("¿Qué conversaciones solo aparecen alrededor de una mesa larga?", "What conversations only happen around a long table?"),
        t("¿Qué se pierde cuando cada uno come solo frente a una pantalla?", "What is lost when everyone eats alone in front of a screen?"),
        t("¿Qué reglas había en la mesa de tu infancia que hoy te parecen curiosas?", "What rules were there at the table in your childhood that seem curious today?"),
        t("¿A quién invitarías a cenar para tener la mejor sobremesa posible?", "Who would you invite to dinner to have the best after-dinner chat possible?"),
        t("¿Qué dice de una cultura la forma en que recibe a sus invitados?", "What does the way a culture welcomes its guests say about it?"),
      ],
      starters: [t("En la mesa se habla de…", "At the table people talk about…"), t("Se pierde…", "What is lost is…"), t("Invitaría a…", "I would invite…")],
    },
  ],
};
