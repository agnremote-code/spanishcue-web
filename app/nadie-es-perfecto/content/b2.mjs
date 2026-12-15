// Nadie es perfecto · B2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para debatir con matices: el perfeccionismo, el estrés en el trabajo, las amistades que se enfrían, el consumo responsable, el teletrabajo y las supersticiones.", "Six topics to debate with nuance: perfectionism, stress at work, friendships that cool off, responsible consumption, remote work and superstitions."),
  categorias: [
    {
      icon: "📐", title: t("El perfeccionismo", "Perfectionism"),
      questions: [
        t("¿En qué momento el perfeccionismo deja de ser una virtud y se convierte en un freno?", "At what point does perfectionism stop being a virtue and become a brake?"),
        t("¿Qué proyecto tuyo nunca terminaste porque nunca te parecía suficientemente bueno?", "Which project of yours did you never finish because it never seemed good enough?"),
        t("¿Por qué crees que algunas personas no soportan entregar algo con errores?", "Why do you think some people can't bear handing in something with mistakes?"),
        t("¿Qué ámbito de tu vida merece todo tu perfeccionismo y cuál ninguno?", "Which area of your life deserves all your perfectionism and which none at all?"),
        t("¿Qué le dirías a alguien que se castiga por cada pequeño fallo?", "What would you say to someone who punishes themselves for every small mistake?"),
      ],
      starters: [t("Para mí deja de ser sano cuando…", "For me it stops being healthy when…"), t("Me pasó con…", "It happened to me with…"), t("Le diría que…", "I'd tell them that…")],
    },
    {
      icon: "🔥", title: t("El estrés en el trabajo", "Stress at work"),
      questions: [
        t("¿Qué señales te avisan de que el trabajo te está desbordando?", "Which signs warn you that work is overwhelming you?"),
        t("¿Hasta qué punto es responsabilidad de la empresa el estrés de sus empleados?", "To what extent is a company responsible for its employees' stress?"),
        t("¿Qué haces para desconectar la cabeza cuando sales del trabajo?", "What do you do to switch your mind off when you leave work?"),
        t("¿Por qué en algunas culturas estar ocupado se vive como un símbolo de estatus?", "Why is being busy seen as a status symbol in some cultures?"),
        t("¿Qué cambio concreto haría tu trabajo mucho menos estresante?", "Which concrete change would make your job much less stressful?"),
      ],
      starters: [t("Me doy cuenta cuando…", "I notice when…"), t("La empresa debería…", "The company should…"), t("Lo que más me ayuda es…", "What helps me most is…")],
    },
    {
      icon: "🧊", title: t("Amistades que se enfrían", "Friendships that cool off"),
      questions: [
        t("¿Qué amistad se apagó poco a poco sin peleas ni culpables?", "Which friendship faded little by little with no fights and no one to blame?"),
        t("¿Vale la pena intentar recuperar a un amigo con el que ya casi no hablas?", "Is it worth trying to win back a friend you hardly talk to any more?"),
        t("¿Qué cambios de la vida adulta separan más a los amigos?", "Which changes of adult life drive friends apart the most?"),
        t("¿Cómo distingues una amistad dormida de una que ya terminó?", "How do you tell a dormant friendship from one that is over?"),
        t("¿Qué gesto pequeño puede volver a encender una amistad?", "What small gesture can rekindle a friendship?"),
      ],
      starters: [t("Nos fuimos alejando porque…", "We drifted apart because…"), t("Creo que vale la pena si…", "I think it's worth it if…"), t("A veces basta con…", "Sometimes all it takes is…")],
    },
    {
      icon: "♻️", title: t("El consumo responsable", "Responsible consumption"),
      questions: [
        t("¿Qué hábito de consumo cambiaste por convicción y cuál te cuesta cambiar?", "Which consumer habit have you changed out of conviction, and which do you find hard to change?"),
        t("¿Puede el consumidor individual cambiar algo o todo depende de las grandes empresas?", "Can the individual consumer change anything, or does it all depend on big companies?"),
        t("¿Qué compra de la que te arrepientes hiciste por impulso?", "Which purchase you regret did you make on impulse?"),
        t("¿Por qué reparar cosas se volvió más caro que comprarlas nuevas?", "Why has repairing things become more expensive than buying them new?"),
        t("¿Qué marca dejarías de comprar si supieras cómo trata a sus trabajadores?", "Which brand would you stop buying if you knew how it treats its workers?"),
      ],
      starters: [t("Desde hace un tiempo ya no…", "For a while now I no longer…"), t("Sinceramente, creo que…", "Honestly, I think…"), t("Me arrepiento de…", "I regret…")],
    },
    {
      icon: "💻", title: t("El teletrabajo", "Remote work"),
      questions: [
        t("¿Qué te dio y qué te quitó trabajar sin oficina?", "What did working without an office give you and take away from you?"),
        t("¿Qué tipo de persona rinde mejor lejos de la oficina?", "What kind of person performs better away from the office?"),
        t("¿Cómo cambia la relación con los compañeros cuando solo se ven en pantalla?", "How does the relationship with colleagues change when they only see each other on screen?"),
        t("¿Qué efecto tiene el teletrabajo en los barrios y en los centros de las ciudades?", "What effect does remote work have on neighbourhoods and city centres?"),
        t("¿Dónde pones el límite entre tu casa y tu trabajo cuando son el mismo lugar?", "Where do you draw the line between home and work when they're the same place?"),
      ],
      starters: [t("Lo mejor fue…", "The best thing was…"), t("Echo de menos…", "I miss…"), t("Mi límite es…", "My limit is…")],
    },
    {
      icon: "🍀", title: t("Las supersticiones", "Superstitions"),
      questions: [
        t("¿Qué superstición cumples aunque te parezca absurda?", "Which superstition do you follow even though it seems absurd to you?"),
        t("¿Por qué gente muy racional sigue tocando madera?", "Why do very rational people still knock on wood?"),
        t("¿Qué superstición de tu país les parece rara a los turistas?", "Which superstition from your country seems strange to tourists?"),
        t("¿Qué objeto o ritual de la suerte te acompaña en momentos importantes?", "Which lucky object or ritual comes with you at important moments?"),
        t("¿Qué función cumplen las supersticiones en una vida llena de incertidumbre?", "What role do superstitions play in a life full of uncertainty?"),
      ],
      starters: [t("Aunque no creo, siempre…", "Although I don't believe it, I always…"), t("En mi país dicen que…", "In my country they say that…"), t("Quizá sirven para…", "Maybe they help to…")],
    },
  ],
};
