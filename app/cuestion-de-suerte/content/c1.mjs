// Cuestión de suerte · C1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para argumentar a fondo: lo que no elegimos, los impuestos, los clásicos, la universidad, vivir entre idiomas y lo que comemos.", "Six topics to argue in depth: what we don't choose, taxes, the classics, university, living between languages and what we eat."),
  categorias: [
    {
      icon: "🎰", title: t("Lo que no elegimos", "What we don't choose"),
      questions: [
        t("¿Qué parte de tu personalidad atribuyes al azar de la familia y la época en que naciste?", "Which part of your personality do you put down to the chance of the family and era you were born into?"),
        t("¿Por qué nos cuesta tanto aceptar que un buen resultado dependió en parte de la suerte?", "Why do we find it so hard to accept that a good result depended partly on luck?"),
        t("¿Qué acontecimiento imprevisto de tu vida te obligó a reescribir tus planes por completo?", "Which unforeseen event in your life forced you to rewrite your plans completely?"),
        t("¿Hasta qué punto es justo premiar o castigar a alguien por circunstancias que no eligió?", "To what extent is it fair to reward or punish someone for circumstances they didn't choose?"),
        t("¿Cómo convive en ti la necesidad de control con la certeza de que casi nada se controla?", "How does your need for control coexist with the certainty that almost nothing can be controlled?"),
      ],
      starters: [t("Sin duda, influyó…", "Without doubt, … had an influence"), t("Nos cuesta porque…", "It's hard for us because…"), t("Me obligó a replantearme…", "It forced me to rethink…")],
    },
    {
      icon: "🧾", title: t("Los impuestos", "Taxes"),
      questions: [
        t("¿Qué servicio público justifica, a tu juicio, cada euro que pagas en impuestos?", "Which public service, in your view, justifies every euro you pay in taxes?"),
        t("¿Por qué en algunos países se presume de no pagar impuestos y en otros se considera vergonzoso?", "Why do people boast about not paying taxes in some countries while in others it is considered shameful?"),
        t("¿Qué opinas de gravar con más fuerza las grandes fortunas y las herencias millonarias?", "What do you think of taxing large fortunes and huge inheritances more heavily?"),
        t("¿Cómo cambiaría tu relación con el Estado si pudieras decidir el destino de tus impuestos?", "How would your relationship with the state change if you could decide where your taxes go?"),
        t("¿Qué parte de la economía sumergida de tu entorno toleras sin decir nada?", "Which part of the informal economy around you do you tolerate without saying anything?"),
      ],
      starters: [t("A mi juicio, …", "In my view, …"), t("Depende mucho de la confianza en…", "It depends a lot on trust in…"), t("Lo tolero porque…", "I tolerate it because…")],
    },
    {
      icon: "📚", title: t("Los clásicos", "The classics"),
      questions: [
        t("¿Qué libro clásico leíste por obligación y releíste años después con otros ojos?", "Which classic book did you read because you had to and reread years later with different eyes?"),
        t("¿Quién decide qué obras merecen llamarse clásicas y con qué autoridad?", "Who decides which works deserve to be called classics, and with what authority?"),
        t("¿Qué obra considerada imprescindible te parece sobrevalorada y por qué?", "Which work considered essential seems overrated to you, and why?"),
        t("¿Tiene sentido adaptar los clásicos para que no ofendan la sensibilidad actual?", "Does it make sense to adapt the classics so they don't offend today's sensitivities?"),
        t("¿Qué película, serie o canción de hoy crees que se estudiará dentro de cien años?", "Which film, series or song of today do you think will be studied in a hundred years?"),
      ],
      starters: [t("De adolescente…, pero ahora…", "As a teenager…, but now…"), t("Sobrevalorada me parece…", "What seems overrated to me is…"), t("Dentro de cien años…", "In a hundred years…")],
    },
    {
      icon: "🏫", title: t("La universidad", "University"),
      questions: [
        t("¿Para qué sirve hoy un título universitario más allá de conseguir trabajo?", "What is a university degree for today beyond getting a job?"),
        t("¿Qué opinas de que la universidad sea gratuita para todos, incluso para quien puede pagarla?", "What do you think of university being free for everyone, even for those who can afford it?"),
        t("¿Qué perdería una sociedad si la mayoría aprendiera con cursos en línea y no en las aulas?", "What would a society lose if most people learned through online courses rather than in classrooms?"),
        t("¿Qué presión sienten los jóvenes de tu entorno por elegir la carrera correcta a los dieciocho?", "What pressure do young people around you feel to choose the right degree at eighteen?"),
        t("¿Qué profesor de tus años de estudio te enseñó a pensar y no solo a memorizar?", "Which teacher from your student years taught you to think and not just to memorise?"),
      ],
      starters: [t("Más allá de…", "Beyond…"), t("Se perdería…", "What would be lost is…"), t("Recuerdo a un profesor que…", "I remember a teacher who…")],
    },
    {
      icon: "🌐", title: t("Vivir entre idiomas", "Living between languages"),
      questions: [
        t("¿Qué rasgo tuyo aparece solo cuando piensas o discutes en una lengua extranjera?", "Which trait of yours only shows up when you think or argue in a foreign language?"),
        t("¿Qué emoción te resulta más fácil expresar en una lengua que no es la tuya?", "Which emotion is easier for you to express in a language that isn't your own?"),
        t("¿Qué se pierde cuando una familia deja de transmitir su lengua a los hijos?", "What is lost when a family stops passing its language on to the children?"),
        t("¿Qué opinas de que el inglés se haya convertido en la lengua común del planeta?", "What do you think of English having become the planet's common language?"),
        t("¿Qué malentendido cultural viviste por traducir algo de forma demasiado literal?", "Which cultural misunderstanding did you experience by translating something too literally?"),
      ],
      starters: [t("Cuando hablo en…, me vuelvo…", "When I speak…, I become…"), t("Se pierde…", "What is lost is…"), t("Una vez traduje…", "Once I translated…")],
    },
    {
      icon: "🥗", title: t("Lo que comemos", "What we eat"),
      questions: [
        t("¿Qué argumentos sobre comer menos carne te convencen y cuáles te parecen exagerados?", "Which arguments about eating less meat convince you and which seem exaggerated?"),
        t("¿Por qué la comida se ha convertido en una seña de identidad política y moral?", "Why has food become a marker of political and moral identity?"),
        t("¿Qué costumbre alimentaria de tu infancia mantienes aunque sepas que no es la más sana?", "Which eating habit from your childhood do you keep even though you know it isn't the healthiest?"),
        t("¿Cómo afecta el precio de los alimentos a lo que realmente pone cada familia en la mesa?", "How does the price of food affect what each family actually puts on the table?"),
        t("¿Qué plato tradicional dejarías de comer si supieras cómo se produce?", "Which traditional dish would you stop eating if you knew how it is produced?"),
      ],
      starters: [t("Me convence que…", "I'm convinced by the fact that…"), t("Lo mantengo porque…", "I keep it because…"), t("Al final, el precio…", "In the end, the price…")],
    },
  ],
};
