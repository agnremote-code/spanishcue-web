// Volver a casa · B2: general adult life topics, argued opinions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis destinos para argumentar: ser de dos lugares, la sobreprotección, la infidelidad, la sanidad pública, la conciliación y las lenguas minoritarias.", "Six destinations to argue about: belonging to two places, overprotective parenting, infidelity, public healthcare, work-life balance and minority languages."),
  categorias: [
    {
      icon: "🧭", title: t("Ser de dos lugares", "Belonging to two places"),
      questions: [
        t("¿Qué ganas y qué pierdes cuando tu vida se reparte entre dos países o dos ciudades?", "What do you gain and lose when your life is split between two countries or two cities?"),
        t("¿Cómo respondes cuando alguien te pregunta de dónde eres y la respuesta no es sencilla?", "How do you answer when someone asks where you're from and the answer isn't simple?"),
        t("¿Por qué a veces uno se siente extranjero justamente al volver a su tierra?", "Why does one sometimes feel like a foreigner precisely when returning home?"),
        t("¿Qué costumbre adoptaste en otro lugar que ahora tu familia no entiende?", "Which habit did you adopt somewhere else that your family now doesn't understand?"),
        t("¿Hasta qué punto se puede elegir el lugar al que uno pertenece?", "To what extent can you choose the place you belong to?"),
      ],
      starters: [t("Lo que se gana es…", "What you gain is…"), t("Me siento extranjero cuando…", "I feel like a foreigner when…"), t("Pertenecer se elige si…", "You choose where you belong if…")],
    },
    {
      icon: "🧸", title: t("La sobreprotección", "Overprotective parenting"),
      questions: [
        t("¿Qué libertades tenías de niño que hoy a muchos padres les parecerían una locura?", "What freedoms did you have as a child that many parents today would find crazy?"),
        t("¿Qué consecuencias tiene para un adulto no haberse frustrado nunca de pequeño?", "What consequences does it have for an adult never to have been frustrated as a child?"),
        t("¿Dónde está la línea entre cuidar a un hijo y no dejarlo crecer?", "Where is the line between looking after a child and not letting them grow up?"),
        t("¿Por qué crees que los padres de hoy tienen más miedo que los de antes?", "Why do you think today's parents are more afraid than those of the past?"),
        t("¿Qué riesgo le permitirías correr a un adolescente aunque te diera miedo?", "Which risk would you let a teenager take even if it scared you?"),
      ],
      starters: [t("De niño yo podía…", "As a child I could…"), t("La línea está en…", "The line is at…"), t("Los padres de hoy temen…", "Today's parents fear…")],
    },
    {
      icon: "💔", title: t("La infidelidad", "Infidelity"),
      questions: [
        t("¿Qué cuenta como infidelidad hoy, con los móviles y las redes de por medio?", "What counts as infidelity today, with phones and social media in the mix?"),
        t("¿Qué necesita una pareja para sobrevivir a una infidelidad y salir más fuerte?", "What does a couple need to survive infidelity and come out stronger?"),
        t("¿Cuándo es lealtad callar un engaño ajeno y cuándo es complicidad?", "When is keeping quiet about someone else's cheating loyalty, and when is it complicity?"),
        t("¿Por qué la sociedad juzga de manera distinta la infidelidad según quién sea infiel?", "Why does society judge infidelity differently depending on who commits it?"),
        t("¿Qué duele más, el engaño en sí o la mentira que lo sostiene?", "What hurts more, the cheating itself or the lie that keeps it going?"),
      ],
      starters: [t("Para mí, es infidelidad si…", "For me, it's infidelity if…"), t("Callar es complicidad cuando…", "Keeping quiet is complicity when…"), t("Duele más…", "What hurts more is…")],
    },
    {
      icon: "🏥", title: t("La sanidad pública", "Public healthcare"),
      questions: [
        t("¿Qué experiencia tuya o de tu familia te hizo valorar, o criticar, el sistema de salud?", "Which experience of yours or your family's made you value, or criticise, the health system?"),
        t("¿Por qué alguien que puede pagar un seguro privado debería defender la sanidad pública?", "Why should someone who can pay for private insurance defend public healthcare?"),
        t("¿Qué harías para reducir las listas de espera sin subir los impuestos?", "What would you do to cut waiting lists without raising taxes?"),
        t("¿Cómo cambia la vida de un país cuando enfermarse puede arruinar a una familia?", "How does life in a country change when getting ill can ruin a family?"),
        t("¿Qué responsabilidad tiene cada persona en cuidar su salud para no saturar el sistema?", "What responsibility does each person have to look after their health so as not to overload the system?"),
      ],
      starters: [t("En mi familia, una vez…", "In my family, once…"), t("Debería defenderla porque…", "They should defend it because…"), t("Para reducir las listas…", "To cut the lists…")],
    },
    {
      icon: "⚖️", title: t("La conciliación", "Work-life balance"),
      questions: [
        t("¿Qué empresa o jefe conoces que facilite de verdad la vida familiar?", "Which company or boss do you know that really makes family life easier?"),
        t("¿Por qué la conciliación sigue recayendo sobre todo en las mujeres?", "Why does work-life balance still fall mainly on women?"),
        t("¿Qué renuncias profesionales hiciste o harías por estar más presente en casa?", "Which career sacrifices have you made or would you make to be more present at home?"),
        t("¿Cómo deberían organizarse los horarios escolares y laborales para encajar?", "How should school and work timetables be organised so they fit together?"),
        t("¿Qué papel tienen los abuelos en la conciliación y qué precio pagan por ello?", "What role do grandparents play in work-life balance and what price do they pay for it?"),
      ],
      starters: [t("Conozco una empresa que…", "I know a company that…"), t("Sigue recayendo en ellas porque…", "It still falls on them because…"), t("Los abuelos…", "Grandparents…")],
    },
    {
      icon: "🗣️", title: t("Las lenguas minoritarias", "Minority languages"),
      questions: [
        t("¿Qué palabras de un idioma o habla regional se quedaron solo en la boca de tus mayores?", "Which words from a language or regional way of speaking stayed only in your elders' mouths?"),
        t("¿Qué se pierde para siempre cuando muere el último hablante de una lengua?", "What is lost forever when the last speaker of a language dies?"),
        t("¿Qué lugar debería tener en la escuela la lengua propia de una región?", "What place should a region's own language have at school?"),
        t("¿Por qué algunas familias dejan de transmitir su idioma a los hijos?", "Why do some families stop passing their language on to their children?"),
        t("¿Qué puede hacer internet para salvar una lengua en peligro, o para acabar con ella?", "What can the internet do to save an endangered language, or to finish it off?"),
      ],
      starters: [t("Mis mayores decían…", "My elders used to say…"), t("Se pierde…", "What is lost is…"), t("Las familias dejan de hablarla porque…", "Families stop speaking it because…")],
    },
  ],
};
