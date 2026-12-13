// Mi yo de 2035 · C1: continuity of identity, ambition, regret, the ethics of
// tomorrow’s technology and the legacy you want to leave. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("¿Serás la misma persona en 2035 o alguien que apenas reconocerías? Hoy las preguntas no van sobre gadgets: van sobre ambición, renuncias, coherencia y lo que quieres que quede de ti.", "Will you be the same person in 2035 or someone you'd barely recognise? Today the questions aren't about gadgets: they're about ambition, sacrifice, consistency and what you want to leave behind."),
  categorias: [
    {
      icon: "🪞", title: t("¿Seguirás siendo tú?", "Will you still be you?"),
      questions: [
        t("¿Qué rasgo de tu carácter estás convencido o convencida de que no cambiará nunca, y qué podría desmentirte?", "What trait of your character are you convinced will never change, and what could prove you wrong?"),
        t("¿Qué opinión que hoy defiendes con firmeza crees que tu yo de 2035 considerará ingenua?", "What opinion you firmly defend today do you think your 2035 self will find naive?"),
        t("¿Qué te inquietaría más: cambiar tanto que no te reconocieras o no haber cambiado en absoluto?", "What would worry you more: changing so much you didn't recognise yourself, or not having changed at all?"),
        t("¿Qué parte de tu identidad depende de circunstancias, como un trabajo o una ciudad, que podrían desaparecer?", "What part of your identity depends on circumstances, like a job or a city, that could disappear?"),
        t("¿Qué conversación tendrías con tu yo de 2035 si estuvieran en desacuerdo sobre algo esencial?", "What conversation would you have with your 2035 self if you disagreed about something essential?"),
      ],
      starters: [t("Estoy convencido o convencida de que…, aunque…", "I'm convinced that…, although…"), t("Me inquietaría más…", "What would worry me more is…"), t("Le reprocharía…", "I'd reproach them for…")],
    },
    {
      icon: "📈", title: t("Ambición y renuncia", "Ambition and sacrifice"),
      questions: [
        t("¿A qué estarías dispuesto o dispuesta a renunciar en los próximos diez años para alcanzar tu meta más ambiciosa?", "What would you be willing to give up in the next ten years to reach your most ambitious goal?"),
        t("¿Qué éxito profesional te parecería una derrota personal si lo consiguieras a costa de tu tiempo o tu salud?", "What professional success would feel like a personal defeat if you achieved it at the cost of your time or health?"),
        t("¿Por qué la generación de tus padres asociaba el éxito con la estabilidad, y la tuya con qué?", "Why did your parents' generation link success with stability, and what does yours link it with?"),
        t("¿Qué ambición ajena, heredada de tu familia o tu entorno, has confundido alguna vez con la tuya propia?", "What ambition belonging to others, inherited from your family or surroundings, have you ever mistaken for your own?"),
        t("¿Qué haría falta para que en 2035 te sintieras satisfecho o satisfecha sin necesidad de compararte?", "What would it take for you to feel satisfied in 2035 without needing to compare yourself?"),
      ],
      starters: [t("Estaría dispuesto o dispuesta a sacrificar…", "I'd be willing to sacrifice…"), t("Lo viviría como una derrota si…", "I'd experience it as a defeat if…"), t("Durante años creí que quería…", "For years I thought I wanted…")],
    },
    {
      icon: "⌛", title: t("Arrepentimientos anticipados", "Regrets in advance"),
      questions: [
        t("¿De qué crees que te arrepentirás en 2035 si sigues viviendo exactamente como ahora?", "What do you think you'll regret in 2035 if you keep living exactly as you do now?"),
        t("¿Qué decisión estás postergando con la excusa de que todavía hay tiempo?", "What decision are you putting off with the excuse that there's still time?"),
        t("¿Qué te dirían en 2035 las personas que hoy descuidas por falta de tiempo?", "What would the people you neglect today for lack of time tell you in 2035?"),
        t("¿Qué arrepentimiento de las personas mayores que conoces intentas no repetir?", "What regret of the older people you know are you trying not to repeat?"),
        t("¿Qué riesgo no tomar hoy podría convertirse en tu mayor pesar dentro de una década?", "What risk not taken today could become your biggest regret in a decade?"),
      ],
      starters: [t("Me temo que lamentaré…", "I'm afraid I'll regret…"), t("Sigo aplazando… con la excusa de…", "I keep putting off … with the excuse that…"), t("Intento no repetir el error de…", "I try not to repeat the mistake of…")],
    },
    {
      icon: "⚙️", title: t("La ética del mañana", "The ethics of tomorrow"),
      questions: [
        t("¿Qué avance tecnológico de los próximos diez años te parece más peligroso precisamente porque parece inofensivo?", "What technological advance of the next ten years seems most dangerous to you precisely because it seems harmless?"),
        t("¿Aceptarías implantes cerebrales que mejoraran tu memoria si eso supusiera ceder tus datos neuronales a una empresa?", "Would you accept brain implants that improved your memory if it meant handing your neural data to a company?"),
        t("¿Qué decisiones nunca deberían delegarse a un algoritmo, por eficaz que llegue a ser?", "What decisions should never be delegated to an algorithm, however effective it becomes?"),
        t("¿Qué responsabilidad tendrá tu generación ante quienes hereden las consecuencias de la inteligencia artificial?", "What responsibility will your generation have towards those who inherit the consequences of artificial intelligence?"),
        t("¿Qué ley crees que será imprescindible en 2035 y que hoy a casi nadie le parece urgente?", "What law do you think will be essential in 2035 that hardly anyone sees as urgent today?"),
      ],
      starters: [t("Lo más peligroso es lo que parece inocuo, como…", "The most dangerous thing is what seems harmless, like…"), t("Jamás delegaría…", "I'd never delegate…"), t("Será imprescindible regular…", "It will be essential to regulate…")],
    },
    {
      icon: "🌍", title: t("El mundo que te tocará", "The world you'll get"),
      questions: [
        t("¿Qué te hace mantener la esperanza sobre el mundo de 2035 a pesar de las noticias?", "What keeps you hopeful about the world of 2035 despite the news?"),
        t("¿Qué conflicto actual crees que marcará la próxima década más de lo que hoy imaginamos?", "What current conflict do you think will shape the next decade more than we imagine today?"),
        t("¿Qué papel quieres tener en tu comunidad dentro de diez años: espectador, participante o protagonista?", "What role do you want to have in your community in ten years: spectator, participant or protagonist?"),
        t("¿Qué privilegio tuyo de hoy podría desaparecer en 2035, y cómo te preparas para ello?", "What privilege of yours today could disappear by 2035, and how are you preparing for it?"),
        t("¿Qué cambio colectivo te gustaría poder decir en 2035 que ayudaste a conseguir?", "What collective change would you like to be able to say in 2035 that you helped achieve?"),
      ],
      starters: [t("Me aferro a la esperanza porque…", "I hold on to hope because…"), t("Subestimamos el alcance de…", "We underestimate the reach of…"), t("Me gustaría poder decir que…", "I'd like to be able to say that…")],
    },
    {
      icon: "🌳", title: t("Tu legado", "Your legacy"),
      questions: [
        t("¿Qué te gustaría haber construido, enseñado o cuidado cuando llegue 2035?", "What would you like to have built, taught or cared for by 2035?"),
        t("¿Qué huella dejas hoy en las personas jóvenes de tu entorno, aunque no lo sepas?", "What mark are you leaving today on the young people around you, even if you don't know it?"),
        t("¿Qué parte de tu trabajo o de tu vida sobrevivirá cuando tú ya no estés?", "What part of your work or your life will survive when you're no longer here?"),
        t("¿Qué conocimiento de tu familia te sientes en la obligación de transmitir antes de que se pierda?", "What family knowledge do you feel obliged to pass on before it's lost?"),
        t("¿Qué frase te gustaría que alguien dijera de ti en 2035 al presentarte?", "What sentence would you like someone to say about you in 2035 when introducing you?"),
      ],
      starters: [t("Me gustaría haber…", "I'd like to have…"), t("Sin proponérmelo, quizás estoy dejando…", "Without meaning to, maybe I'm leaving…"), t("Me encantaría que dijeran…", "I'd love them to say…")],
    },
  ],
};
