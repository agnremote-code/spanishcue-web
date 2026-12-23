// Volver a casa · C2: general adult life topics, abstract and philosophical questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis destinos para pensar a fondo: pertenecer, la inocencia, el deseo, la normalidad, la banalidad del mal y la humildad.", "Six destinations for deep thinking: belonging, innocence, desire, normality, the banality of evil and humility."),
  categorias: [
    {
      icon: "🗝️", title: t("Pertenecer", "Belonging"),
      questions: [
        t("¿Qué precio exige toda pertenencia a cambio del refugio que ofrece?", "What price does every form of belonging demand in exchange for the shelter it offers?"),
        t("¿Hasta qué punto necesitamos un «nosotros» frente a un «ellos» para saber quiénes somos?", "To what extent do we need an «us» versus a «them» to know who we are?"),
        t("¿Cómo se vive en paz sin sentirse de ningún sitio?", "How do you live in peace without feeling you are from anywhere?"),
        t("¿Qué distingue la nostalgia de un lugar del deseo de volver a ser quien eras allí?", "What distinguishes nostalgia for a place from the wish to be again who you were there?"),
        t("¿En qué sentido la lengua materna es la única patria que no se abandona del todo?", "In what sense is your mother tongue the only homeland you never fully leave?"),
      ],
      starters: [t("Toda pertenencia exige…", "All belonging demands…"), t("Necesitamos un «ellos» porque…", "We need a «them» because…"), t("La lengua es patria porque…", "Language is a homeland because…")],
    },
    {
      icon: "🕊️", title: t("La inocencia", "Innocence"),
      questions: [
        t("¿Qué momento concreto marca la pérdida de la inocencia, si es que existe uno?", "Which specific moment marks the loss of innocence, if there is one?"),
        t("¿Qué tiene de admirable y qué de irresponsable un adulto que conserva cierta ingenuidad?", "What is admirable, and what is irresponsible, about an adult who keeps a certain naivety?"),
        t("¿Por qué idealizamos la inocencia infantil cuando los niños pueden ser tan crueles?", "Why do we idealise childhood innocence when children can be so cruel?"),
        t("¿Qué forma de inocencia se puede recuperar después de haber conocido el desencanto?", "What form of innocence can be recovered after having known disillusionment?"),
        t("¿Hasta dónde llega la responsabilidad de quien hace daño sin saberlo?", "How far does the responsibility of someone who does harm unknowingly extend?"),
      ],
      starters: [t("La inocencia se pierde cuando…", "Innocence is lost when…"), t("Idealizamos la infancia porque…", "We idealise childhood because…"), t("Se puede recuperar…", "… can be recovered")],
    },
    {
      icon: "🔥", title: t("El deseo", "Desire"),
      questions: [
        t("¿Deseamos las cosas por sí mismas o porque vemos que otros las desean?", "Do we desire things for themselves or because we see that others desire them?"),
        t("¿Qué ocurre con el deseo cuando por fin se cumple lo que tanto anhelábamos?", "What happens to desire when what we longed for so much is finally fulfilled?"),
        t("¿Qué sabiduría encierra aprender a desear menos, y qué renuncia esconde?", "What wisdom lies in learning to desire less, and what renunciation does it hide?"),
        t("¿Cómo moldea la publicidad deseos que antes ni sabíamos que teníamos?", "How does advertising shape desires we didn't even know we had?"),
        t("¿Qué sería de una vida sin deseo: serenidad plena o puro vacío?", "What would a life without desire be: complete serenity or pure emptiness?"),
      ],
      starters: [t("Deseamos por imitación cuando…", "We desire by imitation when…"), t("Al cumplirse, el deseo…", "Once fulfilled, desire…"), t("Una vida sin deseo sería…", "A life without desire would be…")],
    },
    {
      icon: "📏", title: t("La normalidad", "Normality"),
      questions: [
        t("¿Quién decide qué es normal y con qué autoridad lo hace?", "Who decides what is normal, and with what authority?"),
        t("¿Qué parte de tu vida considerarías rara si la vieras desde fuera por primera vez?", "Which part of your life would you find strange if you saw it from outside for the first time?"),
        t("¿Por qué ansiamos ser especiales y al mismo tiempo nos aterra no encajar?", "Why do we long to be special and at the same time dread not fitting in?"),
        t("¿Qué conductas aceptadas hoy parecerán monstruosas dentro de cien años?", "Which behaviours accepted today will seem monstrous in a hundred years?"),
        t("¿Qué se pierde en una sociedad que patologiza cualquier desviación de la norma?", "What is lost in a society that pathologises any deviation from the norm?"),
      ],
      starters: [t("Lo normal lo decide…", "What's normal is decided by…"), t("Desde fuera, me parecería raro…", "From outside, … would seem strange to me"), t("Dentro de cien años…", "In a hundred years…")],
    },
    {
      icon: "🗂️", title: t("La banalidad del mal", "The banality of evil"),
      questions: [
        t("¿Cómo pueden personas corrientes participar en grandes injusticias sin sentirse culpables?", "How can ordinary people take part in great injustices without feeling guilty?"),
        t("¿Qué papel juegan la obediencia y la rutina en que el mal se vuelva cotidiano?", "What role do obedience and routine play in evil becoming everyday?"),
        t("¿Dónde está el límite entre cumplir órdenes y ser cómplice?", "Where is the line between following orders and being complicit?"),
        t("¿Qué pequeñas indiferencias diarias podrían ser nuestra forma de banalidad del mal?", "Which small daily indifferences could be our own form of the banality of evil?"),
        t("¿Qué hace falta para que alguien diga «no» cuando todo su entorno dice «sí»?", "What does it take for someone to say «no» when everyone around them says «yes»?"),
      ],
      starters: [t("La gente corriente participa porque…", "Ordinary people take part because…"), t("Ser cómplice empieza cuando…", "Complicity begins when…"), t("Para decir «no» hace falta…", "To say «no» you need…")],
    },
    {
      icon: "🌾", title: t("La humildad", "Humility"),
      questions: [
        t("¿Qué diferencia la humildad verdadera de la falsa modestia que busca elogios?", "What distinguishes true humility from false modesty that fishes for praise?"),
        t("¿Por qué las personas más sabias suelen ser las más conscientes de lo que ignoran?", "Why are the wisest people usually the most aware of what they don't know?"),
        t("¿Qué lugar queda para la humildad en una cultura que exige venderse a uno mismo?", "What room is left for humility in a culture that demands you sell yourself?"),
        t("¿Qué experiencia te bajó los humos y qué aprendiste de ella?", "Which experience took you down a peg and what did you learn from it?"),
        t("¿Cuándo la humildad deja de ser virtud y se convierte en autoanulación?", "When does humility stop being a virtue and become self-erasure?"),
      ],
      starters: [t("La falsa modestia…", "False modesty…"), t("Me bajó los humos…", "… took me down a peg"), t("Deja de ser virtud cuando…", "It stops being a virtue when…")],
    },
  ],
};
