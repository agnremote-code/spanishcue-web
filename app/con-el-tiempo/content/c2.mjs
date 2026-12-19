// Con el tiempo · C2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para pensar en voz alta: el tiempo vivido, la deuda entre generaciones, la conciencia, revolución o reforma, el lenguaje que cambia y la belleza efímera.", "Six topics to think aloud about: lived time, the debt between generations, consciousness, revolution or reform, changing language and fleeting beauty."),
  categorias: [
    {
      icon: "🕰️", title: t("El tiempo vivido", "Lived time"),
      questions: [
        t("¿Por qué los años parecen acelerarse a medida que envejecemos?", "Why do the years seem to speed up as we get older?"),
        t("¿Qué diferencia hay entre el tiempo del reloj y el tiempo que uno siente?", "What is the difference between clock time and the time one feels?"),
        t("¿Qué hace que un solo verano pese más en la memoria que una década entera?", "What makes a single summer weigh more in memory than a whole decade?"),
        t("¿Hasta qué punto somos dueños de nuestro tiempo en una economía que lo mide todo?", "To what extent do we own our time in an economy that measures everything?"),
        t("¿Qué significaría vivir una vida larga en intensidad y no en duración?", "What would it mean to live a long life in intensity rather than in length?"),
      ],
      starters: [t("Los años se aceleran porque…", "The years speed up because…"), t("El tiempo que uno siente…", "The time one feels…"), t("Ser dueño del tiempo implica…", "Owning one's time implies…")],
    },
    {
      icon: "⚖️", title: t("La deuda entre generaciones", "The debt between generations"),
      questions: [
        t("¿Qué le debe una generación a la siguiente y qué puede reclamarle a la anterior?", "What does one generation owe the next, and what can it demand from the previous one?"),
        t("¿Con qué argumento se les pide a los jóvenes que financien pensiones que quizá nunca cobrarán?", "With what argument are young people asked to fund pensions they may never receive?"),
        t("¿Qué herencia invisible, de valores o de miedos, recibiste de tus padres?", "Which invisible inheritance, of values or fears, did you receive from your parents?"),
        t("¿Cómo se repara un daño ambiental cuyas víctimas todavía no han nacido?", "How do you repair environmental damage whose victims have not yet been born?"),
        t("¿Qué voz deberían tener las generaciones futuras en las decisiones de hoy?", "What voice should future generations have in today's decisions?"),
      ],
      starters: [t("Una generación le debe a la siguiente…", "A generation owes the next…"), t("Heredé de mis padres…", "I inherited from my parents…"), t("Habría que darles voz mediante…", "They should be given a voice through…")],
    },
    {
      icon: "🧠", title: t("La conciencia", "Consciousness"),
      questions: [
        t("¿Qué nos hace pensar que otra persona siente lo mismo que nosotros por dentro?", "What makes us think another person feels the same inside as we do?"),
        t("¿Qué tendría que pasar para que aceptaras que una máquina es consciente?", "What would have to happen for you to accept that a machine is conscious?"),
        t("¿Hasta dónde llega nuestra obligación moral con los animales que sienten?", "How far does our moral obligation to sentient animals extend?"),
        t("¿Qué queda del yo cuando la memoria se va perdiendo por una enfermedad?", "What remains of the self when memory is lost to illness?"),
        t("¿Por qué la experiencia subjetiva sigue siendo un misterio para la ciencia?", "Why does subjective experience remain a mystery for science?"),
      ],
      starters: [t("Lo deducimos porque…", "We deduce it because…"), t("Aceptaría que es consciente si…", "I would accept it is conscious if…"), t("Del yo queda…", "What remains of the self is…")],
    },
    {
      icon: "🔥", title: t("Revolución o reforma", "Revolution or reform"),
      questions: [
        t("¿Qué cambios sociales profundos se lograron poco a poco y cuáles necesitaron una ruptura?", "Which deep social changes were achieved gradually and which needed a rupture?"),
        t("¿Por qué tantas revoluciones terminan reproduciendo lo que querían destruir?", "Why do so many revolutions end up reproducing what they wanted to destroy?"),
        t("¿Qué precio está dispuesta a pagar una sociedad por acelerar un cambio justo?", "What price is a society willing to pay to speed up a fair change?"),
        t("¿En qué momento la paciencia ante una injusticia se vuelve complicidad?", "At what point does patience with injustice become complicity?"),
        t("¿Qué institución de tu país necesita una transformación de raíz y no un retoque?", "Which institution in your country needs a radical transformation rather than a touch-up?"),
      ],
      starters: [t("Se logró poco a poco…", "… was achieved gradually."), t("Terminan reproduciendo… porque…", "They end up reproducing… because…"), t("La paciencia se vuelve complicidad cuando…", "Patience becomes complicity when…")],
    },
    {
      icon: "🗣️", title: t("El lenguaje que cambia", "Changing language"),
      questions: [
        t("¿Qué palabra nueva te molesta y cuál adoptaste con gusto?", "Which new word annoys you and which did you happily adopt?"),
        t("¿Quién tiene autoridad para decidir qué es correcto en una lengua viva?", "Who has the authority to decide what is correct in a living language?"),
        t("¿Qué revela sobre una sociedad la forma en que cambia su vocabulario?", "What does the way its vocabulary changes reveal about a society?"),
        t("¿Hasta qué punto cambiar las palabras cambia la manera de pensar?", "To what extent does changing words change the way people think?"),
        t("¿Qué expresión de tus abuelos ya casi nadie entiende y merecería sobrevivir?", "Which expression of your grandparents' hardly anyone understands now but deserves to survive?"),
      ],
      starters: [t("Me molesta la palabra…", "The word … annoys me."), t("La autoridad la tienen…", "Authority lies with…"), t("Cambiar las palabras…", "Changing words…")],
    },
    {
      icon: "🌸", title: t("La belleza efímera", "Fleeting beauty"),
      questions: [
        t("¿Por qué lo que dura poco nos conmueve más que lo permanente?", "Why does what lasts briefly move us more than what is permanent?"),
        t("¿Qué obra o momento efímero te emocionó precisamente porque no se podía repetir?", "Which ephemeral work or moment moved you precisely because it could not be repeated?"),
        t("¿Qué cambia en una experiencia cuando la guardamos en el móvil para siempre?", "What changes in an experience when we save it on our phone forever?"),
        t("¿Tiene sentido crear algo sabiendo que desaparecerá en unas horas?", "Does it make sense to create something knowing it will vanish within hours?"),
        t("¿Cómo sería nuestra relación con la vida si fuéramos inmunes al paso del tiempo?", "What would our relationship with life be like if we were immune to the passing of time?"),
      ],
      starters: [t("Nos conmueve porque…", "It moves us because…"), t("Me emocionó… porque…", "… moved me because…"), t("Guardarlo cambia…", "Saving it changes…")],
    },
  ],
};
