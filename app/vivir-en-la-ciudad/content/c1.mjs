// Vivir en la ciudad · C1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Tolerancia, el trabajo que viene, el arte, la confianza, la ciencia y la lealtad: temas de fondo para matizar y argumentar.", "Tolerance, the work to come, art, trust, science and loyalty: deep topics to add nuance and argue."),
  categorias: [
    {
      icon: "🕊️", title: t("Tolerancia", "Tolerance"),
      questions: [
        t("¿Dónde está la frontera entre tolerar y aceptar lo inaceptable?", "Where is the line between tolerating and accepting the unacceptable?"),
        t("¿Qué opinión contraria a la tuya respetas profundamente?", "Which opinion contrary to yours do you deeply respect?"),
        t("¿Cómo se convive con alguien cuyos valores rechazas?", "How do you live with someone whose values you reject?"),
        t("¿Somos hoy más tolerantes o solo más cuidadosos al hablar?", "Are we more tolerant today or just more careful when we speak?"),
        t("¿Qué prejuicio tuyo se derrumbó al conocer a alguien?", "Which of your prejudices collapsed when you met someone?"),
      ],
      starters: [t("La frontera estaría en…", "The line would be…"), t("Respeto aunque no comparta…", "I respect it even though I don't share…"), t("Mi prejuicio era…", "My prejudice was…")],
    },
    {
      icon: "🤖", title: t("El trabajo que viene", "The work to come"),
      questions: [
        t("¿Qué oficios desaparecerán en los próximos veinte años?", "Which jobs will disappear in the next twenty years?"),
        t("¿Qué sentido tendría el trabajo si las máquinas lo hicieran casi todo?", "What would be the point of work if machines did almost everything?"),
        t("¿Trabajarías cuatro días a la semana con menos sueldo?", "Would you work four days a week for less pay?"),
        t("¿Qué habilidades humanas no podrá reemplazar nadie?", "What human skills can nobody replace?"),
        t("¿Cómo cambiaría tu identidad sin tu profesión actual?", "How would your identity change without your current profession?"),
      ],
      starters: [t("Desaparecerán…", "… will disappear."), t("Lo insustituible es…", "What is irreplaceable is…"), t("Sin mi profesión…", "Without my profession…")],
    },
    {
      icon: "🎨", title: t("Arte y belleza", "Art and beauty"),
      questions: [
        t("¿Qué obra de arte te conmovió sin saber por qué?", "Which work of art moved you without knowing why?"),
        t("¿Quién tiene autoridad para decidir lo que es arte?", "Who has the authority to decide what art is?"),
        t("¿Debería el arte incomodar o consolar?", "Should art make us uncomfortable or comfort us?"),
        t("¿Qué belleza cotidiana pasa desapercibida para casi todo el mundo?", "What everyday beauty goes unnoticed by almost everyone?"),
        t("¿Qué perderíamos en un mundo sin arte?", "What would we lose in a world without art?"),
      ],
      starters: [t("Me conmovió…", "I was moved by…"), t("Para mí el arte…", "For me, art…"), t("Perderíamos…", "We would lose…")],
    },
    {
      icon: "🔐", title: t("Confianza", "Trust"),
      questions: [
        t("¿Por qué la confianza tarda tanto en reconstruirse?", "Why does trust take so long to rebuild?"),
        t("¿En qué instituciones públicas confías todavía y por qué?", "Which public institutions do you still trust, and why?"),
        t("¿Qué gesto te hace confiar en un desconocido?", "What gesture makes you trust a stranger?"),
        t("¿Qué secreto contarías solo a una persona en el mundo?", "What secret would you tell only one person in the world?"),
        t("¿Qué deslealtad pequeña sigues recordando años después?", "What small betrayal do you still remember years later?"),
      ],
      starters: [t("La confianza se rompe cuando…", "Trust breaks when…"), t("Todavía confío en…", "I still trust…"), t("Confío en alguien que…", "I trust someone who…")],
    },
    {
      icon: "🔬", title: t("Ciencia y creencias", "Science and beliefs"),
      questions: [
        t("¿Pueden convivir la ciencia y la fe en una misma persona?", "Can science and faith coexist in the same person?"),
        t("¿Qué descubrimiento científico cambió tu manera de pensar?", "Which scientific discovery changed the way you think?"),
        t("¿Por qué mucha gente desconfía de los expertos?", "Why do many people distrust experts?"),
        t("¿Qué límites éticos debería tener la investigación?", "What ethical limits should research have?"),
        t("¿Qué misterio te gustaría que la ciencia resolviera?", "What mystery would you like science to solve?"),
      ],
      starters: [t("Creo que pueden convivir si…", "I think they can coexist if…"), t("Me cambió la idea…", "What changed my mind was…"), t("El límite debería ser…", "The limit should be…")],
    },
    {
      icon: "🛡️", title: t("Lealtad", "Loyalty"),
      questions: [
        t("¿Hasta dónde llega tu lealtad con un amigo que se equivoca?", "How far does your loyalty go with a friend who makes a mistake?"),
        t("¿Ser leal a una empresa tiene sentido hoy?", "Does being loyal to a company make sense today?"),
        t("¿Qué diferencia hay entre lealtad y obediencia?", "What is the difference between loyalty and obedience?"),
        t("¿Cuándo romper una lealtad es lo correcto?", "When is breaking a loyalty the right thing to do?"),
        t("¿A qué ideas has sido fiel toda la vida?", "Which ideas have you been faithful to all your life?"),
      ],
      starters: [t("Mi lealtad llega hasta…", "My loyalty goes as far as…"), t("Romperla sería correcto si…", "Breaking it would be right if…"), t("Siempre he sido fiel a…", "I have always been faithful to…")],
    },
  ],
};
