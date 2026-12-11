// Entrenador personal · C2: the philosophy of the trained body. Discipline and
// pleasure, longevity and biohacking, the gym as a modern temple, the watched
// body, the limits of elite sport and the rhetoric of motivation. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Del templo griego al gimnasio abierto las veinticuatro horas, el cuerpo entrenado siempre ha contado algo de su época. Hoy debates con matices, ironía y argumentos propios.", "From the Greek temple to the 24-hour gym, the trained body has always said something about its time. Today you debate with nuance, irony and your own arguments."),
  categorias: [
    {
      icon: "⚖️", title: t("Disciplina y placer", "Discipline and pleasure"),
      questions: [
        t("¿Ves la cultura del esfuerzo deportivo como una virtud o como una forma elegante de autoexplotación?", "Do you see the culture of sporting effort as a virtue or as an elegant form of self-exploitation?"),
        t("¿Por qué el discurso de «sin dolor no hay recompensa» resulta tan seductor en una sociedad que presume de buscar el bienestar?", "Why is the \"no pain, no gain\" message so seductive in a society that prides itself on seeking wellbeing?"),
        t("¿Qué lugar ocupa el placer puro de moverse en una época que lo convierte todo en rendimiento?", "What place does the pure pleasure of moving have in an age that turns everything into performance?"),
        t("¿En qué medida la obsesión por el autocontrol físico compensa la falta de control sobre otras esferas de la vida?", "To what extent does the obsession with physical self-control make up for a lack of control over other areas of life?"),
        t("¿Te reconoces en la paradoja de quien disfruta más de haber entrenado que de entrenar?", "Do you recognise yourself in the paradox of someone who enjoys having trained more than training?"),
      ],
      starters: [t("Cabría preguntarse si…", "One might ask whether…"), t("Me temo que, en el fondo…", "I'm afraid that, deep down…"), t("Lejos de ser una virtud…", "Far from being a virtue…")],
    },
    {
      icon: "🧬", title: t("Vivir más o vivir mejor", "Living longer or living better"),
      questions: [
        t("¿Qué te sugiere que algunos multimillonarios gasten fortunas en protocolos para retrasar el envejecimiento?", "What do you make of some billionaires spending fortunes on protocols to delay ageing?"),
        t("¿Hasta qué punto la longevidad se está convirtiendo en un nuevo privilegio de clase?", "To what extent is longevity becoming a new class privilege?"),
        t("¿Qué perderíamos culturalmente si la vejez dejara de verse como una etapa y pasara a tratarse como una enfermedad?", "What would we lose culturally if old age stopped being seen as a stage of life and were treated as a disease?"),
        t("¿Qué te parece más sensato: optimizar cada hábito con datos o fiarse del sentido común heredado?", "What seems more sensible to you: optimising every habit with data or trusting inherited common sense?"),
        t("¿Cambiaría tu relación con el ejercicio si supieras con exactitud cuántos años te añade?", "Would your relationship with exercise change if you knew exactly how many years it adds?"),
      ],
      starters: [t("Me inquieta que…", "It worries me that…"), t("Habría que desconfiar de…", "We should be wary of…"), t("Si lo supiera con exactitud…", "If I knew exactly…")],
    },
    {
      icon: "🏛️", title: t("El gimnasio como templo", "The gym as a temple"),
      questions: [
        t("¿En qué sentido se parecen los gimnasios actuales a los templos, con sus rituales, sus fieles y sus promesas?", "In what sense are today's gyms like temples, with their rituals, their faithful and their promises?"),
        t("¿Por qué crees que ciertas comunidades deportivas generan una pertenencia casi religiosa?", "Why do you think certain sports communities create an almost religious sense of belonging?"),
        t("¿Qué dice de nuestra época que el espejo sea el objeto central de un gimnasio?", "What does it say about our times that the mirror is the central object of a gym?"),
        t("¿Ha sustituido el culto al cuerpo a otras formas de trascendencia que antes ofrecían la religión o la política?", "Has the cult of the body replaced other forms of transcendence that religion or politics used to offer?"),
        t("¿Qué diferencia hay entre el ideal del cuerpo atlético en la Antigüedad clásica y el de las redes sociales?", "What is the difference between the ideal of the athletic body in classical antiquity and that of social media?"),
      ],
      starters: [t("La analogía funciona hasta cierto punto…", "The analogy works up to a point…"), t("No es casual que…", "It's no coincidence that…"), t("Salvando las distancias…", "Making allowances for the differences…")],
    },
    {
      icon: "🛰️", title: t("El cuerpo vigilado", "The monitored body"),
      questions: [
        t("¿Aceptarías que tu seguro médico te bajara la cuota a cambio de controlar tu actividad física a diario?", "Would you accept your health insurer lowering your premium in exchange for monitoring your physical activity every day?"),
        t("¿Qué riesgos ves en que una empresa acumule años de datos sobre tu pulso, tu sueño y tu ciclo de entrenamiento?", "What risks do you see in a company accumulating years of data on your pulse, your sleep and your training cycle?"),
        t("¿En qué momento la responsabilidad individual sobre la salud se vuelve un argumento para culpar a los enfermos?", "At what point does individual responsibility for health become an argument for blaming the sick?"),
        t("¿Debería un Estado promover activamente el ejercicio, o eso invade una esfera estrictamente privada?", "Should a state actively promote exercise, or does that invade a strictly private sphere?"),
        t("¿Qué tipo de sociedad imaginas si el rendimiento físico llegara a medirse como el crédito bancario?", "What kind of society do you imagine if physical performance came to be measured like a credit score?"),
      ],
      starters: [t("A primera vista es tentador, pero…", "At first sight it's tempting, but…"), t("El riesgo de fondo es…", "The underlying risk is…"), t("Me imagino una sociedad en la que…", "I imagine a society in which…")],
    },
    {
      icon: "🥇", title: t("Los límites del deporte de élite", "The limits of elite sport"),
      questions: [
        t("¿Dónde pondrías la línea entre la tecnología que ayuda al deportista y la que desvirtúa la competición?", "Where would you draw the line between technology that helps the athlete and technology that distorts the competition?"),
        t("¿Tiene sentido seguir persiguiendo el dopaje si ya hay deportistas que entrenan con tecnología al alcance de pocos?", "Does it make sense to keep chasing doping if there are already athletes training with technology only a few can access?"),
        t("¿Qué responsabilidad tiene el público en el daño físico y mental que sufren muchos deportistas de élite?", "What responsibility does the public have for the physical and mental harm many elite athletes suffer?"),
        t("¿Qué opinas de que haya atletas que hablen abiertamente de ansiedad y se retiren en plena competición?", "What do you think of athletes who talk openly about anxiety and withdraw in the middle of a competition?"),
        t("¿Consideras el récord una meta legítima o un fetiche que acabará rompiendo el cuerpo humano?", "Do you consider the record a legitimate goal or a fetish that will end up breaking the human body?"),
      ],
      starters: [t("La línea es difusa, porque…", "The line is blurred, because…"), t("No nos engañemos…", "Let's not fool ourselves…"), t("Lo admirable, a mi juicio…", "What is admirable, in my view…")],
    },
    {
      icon: "📣", title: t("El arte de motivar", "The art of motivating"),
      questions: [
        t("¿Qué entrenador, profesor o jefe consiguió sacar lo mejor de ti y con qué estrategia?", "Which coach, teacher or boss managed to bring out the best in you, and with what strategy?"),
        t("¿Funciona de verdad el entrenador que grita y humilla, o es un mito del cine?", "Does the coach who shouts and humiliates really work, or is it a movie myth?"),
        t("¿Cómo motivarías a un cliente que ha perdido toda la fe en sí mismo sin caer en frases de taza?", "How would you motivate a client who has lost all faith in themselves without falling back on mug slogans?"),
        t("¿Qué diferencia hay entre exigir y presionar cuando alguien depende emocionalmente de ti?", "What is the difference between demanding and pressuring when someone depends on you emotionally?"),
        t("¿Qué discurso de vestuario improvisarías ahora mismo para un equipo que va perdiendo por tres goles?", "What locker-room speech would you improvise right now for a team that is three goals down?"),
      ],
      starters: [t("Lo que funcionó conmigo fue…", "What worked with me was…"), t("Ni se te ocurra rendirte ahora…", "Don't you dare give up now…"), t("Exigir no es lo mismo que…", "Demanding isn't the same as…")],
    },
  ],
};
