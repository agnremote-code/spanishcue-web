// Cuestión de suerte · B1: general life topics, open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para opinar y contar experiencias: las casualidades, lo que estudiaste, viajar solo, los mensajes sin respuesta, vivir con los padres de adulto y la creatividad.", "Six topics for giving opinions and sharing experiences: coincidences, what you studied, travelling alone, unanswered messages, living with your parents as an adult and creativity."),
  categorias: [
    {
      icon: "🔀", title: t("Casualidades", "Coincidences"),
      questions: [
        t("¿Qué casualidad de tu vida parece inventada cuando la cuentas?", "Which coincidence in your life sounds made up when you tell it?"),
        t("¿Con qué persona conocida te cruzaste en el lugar más inesperado?", "Which person you know did you bump into in the most unexpected place?"),
        t("¿Qué decisión pequeña cambió por completo el rumbo de un año?", "Which small decision completely changed the course of a year?"),
        t("¿Cómo sería tu vida si aquel día hubieras tomado otro autobús?", "What would your life be like if you had taken a different bus that day?"),
        t("¿Qué piensas cuando alguien dice que las casualidades no existen?", "What do you think when someone says coincidences don't exist?"),
      ],
      starters: [t("Parece mentira, pero…", "It sounds unbelievable, but…"), t("Si no hubiera…", "If I hadn't…"), t("Yo creo que…", "I think that…")],
    },
    {
      icon: "🎓", title: t("Lo que estudiaste", "What you studied"),
      questions: [
        t("¿Por qué elegiste tus estudios y quién influyó en esa elección?", "Why did you choose your studies and who influenced that choice?"),
        t("¿Qué asignatura odiabas y hoy te resulta útil?", "Which subject did you hate that is useful to you today?"),
        t("¿Qué estudiarías ahora si el tiempo y el dinero no importaran?", "What would you study now if time and money didn't matter?"),
        t("¿Qué aprendiste en tus estudios que no aparecía en ningún examen?", "What did you learn during your studies that was never in any exam?"),
        t("¿Cómo recuerdas las noches antes de los exámenes finales?", "How do you remember the nights before final exams?"),
      ],
      starters: [t("Mi elección tuvo que ver con…", "My choice had to do with…"), t("En aquel momento…", "At that time…"), t("Si pudiera, estudiaría…", "If I could, I would study…")],
    },
    {
      icon: "🎒", title: t("Viajar solo", "Travelling alone"),
      questions: [
        t("¿Qué descubriste de ti la primera vez que viajaste sin compañía?", "What did you discover about yourself the first time you travelled without company?"),
        t("¿Qué ventaja tiene comer solo en un restaurante de otro país?", "What is the advantage of eating alone in a restaurant in another country?"),
        t("¿Qué destino te daría miedo visitar sin nadie al lado?", "Which destination would scare you to visit with nobody beside you?"),
        t("¿Cómo haces amigos cuando estás de viaje lejos de casa?", "How do you make friends when you are travelling far from home?"),
        t("¿Qué consejo le darías a alguien que nunca viajó por su cuenta?", "What advice would you give someone who has never travelled on their own?"),
      ],
      starters: [t("Me di cuenta de que…", "I realised that…"), t("Lo bueno es que…", "The good thing is that…"), t("Le diría que…", "I would tell them that…")],
    },
    {
      icon: "📵", title: t("Mensajes sin respuesta", "Unanswered messages"),
      questions: [
        t("¿Cuánto esperas una respuesta antes de pensar que algo va mal?", "How long do you wait for a reply before thinking something is wrong?"),
        t("¿Qué mensaje tienes pendiente de contestar desde hace semanas?", "Which message have you been meaning to answer for weeks?"),
        t("¿Qué opinas de las personas que desaparecen sin dar explicaciones?", "What do you think of people who disappear without explanation?"),
        t("¿Cómo te sientes cuando ves el doble check azul y nada más?", "How do you feel when you see the two blue ticks and nothing else?"),
        t("¿Qué conversación terminaste en silencio y ahora te gustaría retomar?", "Which conversation did you end in silence that you would now like to pick up again?"),
      ],
      starters: [t("Normalmente espero…", "I usually wait…"), t("Me molesta que…", "It bothers me that…"), t("Tengo pendiente…", "I still have to…")],
    },
    {
      icon: "🏡", title: t("Vivir con los padres de adulto", "Living with your parents as an adult"),
      questions: [
        t("¿A qué edad se van de casa los jóvenes en tu país y por qué?", "At what age do young people leave home in your country and why?"),
        t("¿Qué norma de casa de tus padres seguirías respetando hoy?", "Which house rule of your parents would you still respect today?"),
        t("¿Qué ventajas y desventajas ves en compartir casa con tu familia?", "What advantages and disadvantages do you see in sharing a home with your family?"),
        t("¿Cómo cambió tu relación con tus padres cuando dejaste de vivir con ellos?", "How did your relationship with your parents change when you stopped living with them?"),
        t("¿Qué opinas de los adultos que vuelven a casa de sus padres?", "What do you think of adults who move back to their parents' home?"),
      ],
      starters: [t("En mi país…", "In my country…"), t("Por un lado…, por otro…", "On the one hand…, on the other…"), t("Desde que…", "Since…")],
    },
    {
      icon: "🎨", title: t("La creatividad", "Creativity"),
      questions: [
        t("¿En qué parte de tu vida eres más creativo, aunque no lo parezca?", "In which part of your life are you most creative, even if it doesn't seem so?"),
        t("¿Qué idea original tuviste y nunca llevaste a la práctica?", "Which original idea did you have and never put into practice?"),
        t("¿Dónde se te ocurren las mejores ideas: en la ducha, caminando o de noche?", "Where do you get your best ideas: in the shower, walking or at night?"),
        t("¿Qué actividad creativa abandonaste de niño y te gustaría retomar?", "Which creative activity did you give up as a child and would like to take up again?"),
        t("¿Cómo reaccionas cuando alguien critica algo que creaste con cariño?", "How do you react when someone criticises something you made with love?"),
      ],
      starters: [t("Aunque no lo parezca…", "Even if it doesn't seem so…"), t("Se me ocurren cuando…", "They come to me when…"), t("Me gustaría volver a…", "I'd like to go back to…")],
    },
  ],
};
