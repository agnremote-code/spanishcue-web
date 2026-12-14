// Lo que de verdad importa · C2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Sentido, libertad, mérito, verdad, arrepentimiento y legado: preguntas abiertas para pensar la propia vida y sostener ideas complejas.", "Meaning, freedom, merit, truth, regret and legacy: open questions to think about your own life and hold complex ideas."),
  categorias: [
    {
      icon: "🧩", title: t("El sentido de una vida", "The meaning of a life"),
      questions: [
        t("¿Se encuentra el sentido de la vida o se construye a medida que se vive?", "Is the meaning of life found, or built as you live?"),
        t("¿Qué momento de tu vida te hizo replantearte para qué haces lo que haces?", "What moment of your life made you rethink why you do what you do?"),
        t("¿Qué lugar ocupan el placer, el deber y el propósito en una vida bien vivida?", "What place do pleasure, duty and purpose have in a life well lived?"),
        t("¿Por qué tantas personas sienten vacío en medio de vidas aparentemente completas?", "Why do so many people feel empty in the middle of apparently complete lives?"),
        t("¿Qué pregunta sobre tu propia vida sigues sin poder responder?", "What question about your own life can you still not answer?"),
      ],
      starters: [t("Me inclino a pensar que…", "I'm inclined to think that…"), t("Fue entonces cuando me pregunté…", "That was when I asked myself…"), t("Todavía no sé…", "I still don't know…")],
    },
    {
      icon: "🕊️", title: t("Libertad y lazos", "Freedom and ties"),
      questions: [
        t("¿Cuánta libertad estamos dispuestos a ceder a cambio de pertenecer?", "How much freedom are we willing to give up in exchange for belonging?"),
        t("¿Qué vínculo de tu vida te limita y a la vez te sostiene?", "Which bond in your life limits you and supports you at the same time?"),
        t("¿Puede alguien ser plenamente libre sin estar solo?", "Can someone be fully free without being alone?"),
        t("¿Qué obligaciones familiares aceptarías aunque contradijeran tus planes?", "What family obligations would you accept even if they contradicted your plans?"),
        t("¿Cómo cambió tu idea de libertad al asumir responsabilidades con otros?", "How did your idea of freedom change when you took on responsibilities to others?"),
      ],
      starters: [t("Cedería libertad siempre que…", "I would give up freedom as long as…"), t("Ese vínculo me limita, pero…", "That bond limits me, but…"), t("Antes entendía la libertad como…", "I used to understand freedom as…")],
    },
    {
      icon: "🎲", title: t("Mérito y suerte", "Merit and luck"),
      questions: [
        t("¿Qué parte de lo que has logrado se debe al esfuerzo y cuál a la suerte?", "How much of what you have achieved is due to effort, and how much to luck?"),
        t("¿Por qué nos resistimos a admitir el peso del azar en nuestros éxitos?", "Why do we resist admitting the weight of chance in our successes?"),
        t("¿Qué ventaja de origen tuviste que tardaste en reconocer?", "What advantage of birth took you a long time to recognise?"),
        t("¿Cómo debería una sociedad tratar a quienes tienen mala suerte?", "How should a society treat those who have bad luck?"),
        t("¿Qué cambia en nuestra forma de juzgar a los demás si aceptamos el papel de la suerte?", "What changes in the way we judge others if we accept the role of luck?"),
      ],
      starters: [t("Sin restarle mérito al esfuerzo…", "Without taking merit away from effort…"), t("Tardé en reconocer que…", "It took me a while to recognise that…"), t("Si aceptáramos el azar…", "If we accepted chance…")],
    },
    {
      icon: "🎭", title: t("Verdad y mentiras piadosas", "Truth and white lies"),
      questions: [
        t("¿Qué verdades preferirías no conocer sobre las personas que quieres?", "What truths would you rather not know about the people you love?"),
        t("¿Cuándo la sinceridad absoluta se convierte en una forma de crueldad?", "When does absolute sincerity become a form of cruelty?"),
        t("¿Qué mentira piadosa sostienes desde hace años y por qué no la deshaces?", "What white lie have you kept up for years, and why don't you undo it?"),
        t("¿Qué verdad sobre ti mismo o ti misma tardaste años en aceptar?", "What truth about yourself took you years to accept?"),
        t("¿Puede una relación profunda basarse en no decirlo todo?", "Can a deep relationship be based on not saying everything?"),
      ],
      starters: [t("Hay verdades que…", "There are truths that…"), t("La sinceridad se vuelve crueldad cuando…", "Sincerity becomes cruelty when…"), t("Tardé años en aceptar que…", "It took me years to accept that…")],
    },
    {
      icon: "🌀", title: t("Arrepentimiento", "Regret"),
      questions: [
        t("¿Qué pesa más con los años: los errores cometidos o las oportunidades dejadas pasar?", "What weighs more over the years: the mistakes you made or the opportunities you let pass?"),
        t("¿Qué sentido tiene arrepentirse de algo que ya no se puede cambiar?", "What is the point of regretting something that can no longer be changed?"),
        t("¿Qué decisión equivocada terminó llevándote a algo valioso?", "Which wrong decision ended up leading you to something valuable?"),
        t("¿Cómo se convive con el arrepentimiento sin que paralice el presente?", "How do you live with regret without letting it paralyse the present?"),
        t("¿A quién le pedirías perdón hoy si tuvieras la oportunidad?", "Who would you apologise to today if you had the chance?"),
      ],
      starters: [t("Me pesa más…", "What weighs on me more is…"), t("Aunque fue un error…", "Although it was a mistake…"), t("Le pediría perdón a…", "I would apologise to…")],
    },
    {
      icon: "🏛️", title: t("Legado", "Legacy"),
      questions: [
        t("¿Qué huella te gustaría dejar en las personas que te conocieron?", "What mark would you like to leave on the people who knew you?"),
        t("¿Qué legado invisible recibiste de alguien que ya no está?", "What invisible legacy did you receive from someone who is no longer here?"),
        t("¿Importa ser recordado o basta con haber vivido bien?", "Does it matter to be remembered, or is it enough to have lived well?"),
        t("¿Qué harías distinto este año si pensaras en cómo te recordarán?", "What would you do differently this year if you thought about how you'll be remembered?"),
        t("¿Qué historia de tu familia merece no perderse y quién la contará?", "Which story from your family deserves not to be lost, and who will tell it?"),
      ],
      starters: [t("Me gustaría que me recordaran por…", "I would like to be remembered for…"), t("Esa persona me dejó…", "That person left me…"), t("Esa historia merece…", "That story deserves…")],
    },
  ],
};
