// Un día sin pantallas · C2: technology and the human condition, boredom,
// the gaze, time, reality, and what we owe our future attention. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("La última sesión del día sin pantallas ya no habla de aplicaciones: habla de qué es ser humano cuando una parte de nuestra vida transcurre a través de un cristal. Aburrimiento, mirada, tiempo, realidad.", "The last session of the day without screens no longer talks about apps: it talks about what it means to be human when part of our life takes place behind glass. Boredom, the gaze, time, reality."),
  categorias: [
    {
      icon: "🧬", title: t("Lo humano y la máquina", "The human and the machine"),
      questions: [
        t("¿Qué capacidad humana crees que estamos externalizando en las pantallas sin medir lo que perdemos con ello?", "Which human ability do you think we are outsourcing to screens without measuring what we lose?"),
        t("¿Hasta qué punto el teléfono se ha convertido en una prolongación de nuestro cuerpo y nuestra memoria?", "To what extent has the phone become an extension of our body and our memory?"),
        t("¿Qué te parece la idea de que cada tecnología nos da un poder y nos amputa otro?", "What do you think of the idea that every technology gives us one power and cuts off another?"),
        t("¿Qué rasgo de tu forma de pensar sospechas que ha sido moldeado por años de interacción con pantallas?", "Which feature of your way of thinking do you suspect has been shaped by years of interacting with screens?"),
        t("¿Qué parte de lo humano te parece irreductible a cualquier interfaz, por sofisticada que sea?", "What part of being human seems irreducible to any interface, however sophisticated?"),
      ],
      starters: [t("Estamos cediendo, quizá sin saberlo,…", "We are giving up, perhaps without knowing it,…"), t("El teléfono ya funciona como…", "The phone already works as…"), t("Hay algo irreductible en…", "There is something irreducible in…")],
    },
    {
      icon: "🥱", title: t("El elogio del aburrimiento", "In praise of boredom"),
      questions: [
        t("¿Qué ideas, decisiones o deseos tuyos nacieron de un aburrimiento profundo que hoy casi nunca te permites?", "Which of your ideas, decisions or desires were born from a deep boredom you hardly ever allow yourself today?"),
        t("¿Por qué nos resulta tan insoportable el vacío de unos minutos sin estímulos?", "Why do we find the emptiness of a few minutes without stimuli so unbearable?"),
        t("¿Qué perdería la creatividad de una generación que nunca ha conocido el tedio verdadero?", "What would the creativity of a generation that has never known real tedium lose?"),
        t("¿Qué diferencia hay entre el ocio contemplativo y el entretenimiento que solo llena el tiempo?", "What is the difference between contemplative leisure and entertainment that just fills time?"),
        t("¿Qué harías con una tarde entera en la que no estuviera permitido hacer nada útil?", "What would you do with a whole afternoon in which doing anything useful was not allowed?"),
      ],
      starters: [t("Muchas de mis mejores ideas surgieron cuando…", "Many of my best ideas came when…"), t("El vacío nos asusta porque…", "Emptiness scares us because…"), t("Lo contemplativo se distingue en que…", "What makes the contemplative different is that…")],
    },
    {
      icon: "👀", title: t("La mirada", "The gaze"),
      questions: [
        t("¿Qué cambia en un encuentro cuando las dos personas se miran a los ojos sin ninguna pantalla de por medio?", "What changes in an encounter when two people look each other in the eye with no screen in between?"),
        t("¿Qué detalle del mundo has dejado de ver porque caminas mirando hacia abajo?", "What detail of the world have you stopped seeing because you walk looking down?"),
        t("¿Cómo ha transformado la cámara frontal la manera en que nos miramos a nosotros mismos?", "How has the front camera transformed the way we look at ourselves?"),
        t("¿Qué significa ser visto de verdad por alguien en una época de exposición constante?", "What does it mean to be truly seen by someone in an age of constant exposure?"),
        t("¿Qué paisaje, rostro o escena te gustaría contemplar durante una hora sin la tentación de fotografiarlo?", "Which landscape, face or scene would you like to contemplate for an hour without the temptation to photograph it?"),
      ],
      starters: [t("Sin pantallas, la mirada…", "Without screens, the gaze…"), t("He dejado de fijarme en…", "I've stopped noticing…"), t("Ser visto de verdad implica…", "Being truly seen means…")],
    },
    {
      icon: "⌛", title: t("El tiempo", "Time"),
      questions: [
        t("¿Por qué el tiempo frente a una pantalla parece desaparecer sin dejar recuerdo, mientras una tarde sin ella se dilata?", "Why does time in front of a screen seem to vanish without leaving a memory, while an afternoon without one stretches out?"),
        t("¿Qué relación hay entre la inmediatez digital y nuestra creciente impaciencia en la vida cotidiana?", "What connection is there between digital immediacy and our growing impatience in everyday life?"),
        t("¿Qué parte de tu tiempo te gustaría reclamar como propio, al margen de toda notificación?", "What part of your time would you like to reclaim as your own, away from all notifications?"),
        t("¿Qué te inquieta más: el tiempo que pierdes en las pantallas o el que ni siquiera percibes que pierdes?", "What unsettles you more: the time you waste on screens or the time you don't even notice you're wasting?"),
        t("¿Cómo te gustaría recordar estos años cuando seas mayor: como una época conectada o como una época vivida?", "How would you like to remember these years when you're older: as a connected time or as a lived time?"),
      ],
      starters: [t("El tiempo de pantalla no deja huella porque…", "Screen time leaves no trace because…"), t("La inmediatez nos ha vuelto…", "Immediacy has made us…"), t("Me gustaría reclamar…", "I would like to reclaim…")],
    },
    {
      icon: "🌫️", title: t("La realidad", "Reality"),
      questions: [
        t("¿Qué ocurre con nuestra noción de realidad cuando cualquier imagen o voz puede fabricarse a la perfección?", "What happens to our sense of reality when any image or voice can be perfectly faked?"),
        t("¿Qué experiencia vivida en una pantalla te pareció más real que muchas de tu vida física?", "Which experience on a screen felt more real to you than many in your physical life?"),
        t("¿Hasta qué punto vivimos dentro de burbujas que nos muestran un mundo diseñado a la medida de nuestros prejuicios?", "To what extent do we live inside bubbles that show us a world tailored to our prejudices?"),
        t("¿Qué te ancla a lo real cuando el exceso de información te desorienta?", "What anchors you to reality when too much information disorients you?"),
        t("¿Qué perderíamos si una realidad virtual perfecta resultara más placentera que la vida misma?", "What would we lose if a perfect virtual reality turned out to be more pleasurable than life itself?"),
      ],
      starters: [t("La noción de verdad se resquebraja cuando…", "The notion of truth cracks when…"), t("Me anclan a lo real…", "What anchors me to reality is…"), t("Perderíamos lo que hay de imprevisible en…", "We would lose the unpredictability of…")],
    },
    {
      icon: "🔭", title: t("Mañana, sin pantallas", "Tomorrow, without screens"),
      questions: [
        t("¿Qué hábito sostenible, y no heroico, adoptarías tras este día para vivir con más presencia?", "What sustainable, not heroic, habit would you adopt after this day to live with more presence?"),
        t("¿Qué conversación tendrías con alguien que no ha conocido la vida sin pantallas para explicarle qué se perdió?", "What would you say to someone who has never known life without screens to explain what was lost?"),
        t("¿Qué te gustaría que los historiadores del futuro dijeran sobre cómo tu generación convivió con la tecnología?", "What would you like future historians to say about how your generation lived with technology?"),
        t("¿Qué espacio de tu casa o de tu día convertirías en un santuario libre de pantallas, y por qué ese?", "Which space in your home or your day would you turn into a screen-free sanctuary, and why that one?"),
        t("¿Qué te ha enseñado la idea misma de pasar un día sin pantallas sobre tu manera de vivir?", "What has the very idea of spending a day without screens taught you about the way you live?"),
      ],
      starters: [t("Adoptaría algo tan modesto como…", "I would adopt something as modest as…"), t("Le explicaría que…", "I would explain to them that…"), t("Convertiría… en un santuario porque…", "I would turn… into a sanctuary because…")],
    },
  ],
};
