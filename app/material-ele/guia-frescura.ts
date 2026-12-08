/**
 * «Actualizado» block for the long guides with the most search potential (plan SEO 2026-12-08, nivel 4 punto 17):
 * a dated note plus a summary table at the top of the guide. The table is real new content (a one-screen summary of
 * the guide), so the guide's dateModified moves to FRESCURA_DAY through app/material-ele/indice.ts.
 */
export const FRESCURA_DAY = "2026-12-08";
export const FRESCURA_LABEL = "diciembre de 2026";

export type Frescura = { caption: string; head: [string, string, string]; rows: [string, string, string][] };

export const guiaFrescura: Record<string, Frescura> = {
  "materiales-para-ensenar-espanol": {
    caption: "Qué material pedir según el nivel",
    head: ["Nivel", "Qué necesita el material", "Cómo termina la clase"],
    rows: [
      ["A1", "Mucho apoyo visual, frases modelo y vocabulario del día a día", "El alumno se presenta o pide algo con frases completas"],
      ["A2", "Contexto narrativo y contraste de pasados", "Cuenta una anécdota corta"],
      ["B1", "Opinión, deseos y primer subjuntivo en situaciones", "Defiende una idea con dos razones"],
      ["B2", "Debate, matices y conectores", "Argumenta y reformula ante una objeción"],
      ["C1–C2", "Textos reales, registro y precisión léxica", "Sostiene una conversación larga sobre un tema abstracto"],
    ],
  },
  "preparar-una-clase-de-espanol-rapido": {
    caption: "Los 10 minutos de preparación, repartidos",
    head: ["Minuto", "Qué haces", "Resultado"],
    rows: [
      ["1–2", "Escribes el objetivo en una frase", "Sabes qué tiene que poder decir el alumno"],
      ["3–6", "Eliges una clase o ficha de su nivel con contexto, práctica y cierre", "La secuencia ya está hecha"],
      ["7–8", "Preparas dos preguntas personales para el cierre", "La clase termina con el alumno hablando"],
      ["9–10", "Dejas una actividad de reserva", "No te quedas sin material si sobra tiempo"],
    ],
  },
  "fichas-ele-para-imprimir-y-proyectar": {
    caption: "Qué tipo de ficha usar y cuándo",
    head: ["Tipo de ficha", "Sirve para", "Mejor formato"],
    rows: [
      ["Gramática con soluciones", "Practicar una forma recién presentada", "Proyectar y corregir en el momento"],
      ["Vocabulario", "Fijar palabras de un tema con imágenes", "Imprimir para el cuaderno"],
      ["Funciones comunicativas", "Pedir, opinar, quejarse: frases para usar ya", "Proyectar en clase online"],
      ["Cultura", "Abrir conversación con un dato real", "Cualquiera de los dos"],
    ],
  },
  "actividades-de-conversacion-en-espanol-para-adultos": {
    caption: "Formatos de conversación según lo que buscas",
    head: ["Formato", "Cuándo usarlo", "Duración"],
    rows: [
      ["Preguntas por nivel", "Calentamiento o cierre de cualquier clase", "5–15 min"],
      ["Roleplay con desenlace", "Practicar una situación real (médico, alquiler, queja)", "15–20 min"],
      ["Juego de conversación", "Grupos o alumnos que se bloquean con preguntas directas", "20–30 min"],
      ["Mundo 3D", "Clase online en la que la situación es el juego", "30–45 min"],
      ["Debate guiado", "B2 en adelante, para argumentar y matizar", "20–30 min"],
    ],
  },
  "ejercicios-ele-con-soluciones": {
    caption: "Tres formas de corregir con las soluciones a la vista",
    head: ["Forma", "Cómo se hace", "Para qué nivel"],
    rows: [
      ["Autocorrección", "El alumno compara con la solución y explica cada error", "A2 en adelante"],
      ["Corrección en voz alta", "El alumno lee su respuesta y justifica la elección", "Todos"],
      ["Error del día", "Eliges un fallo repetido y lo conviertes en dos frases nuevas", "Todos"],
    ],
  },
  "como-dar-clases-de-espanol-online": {
    caption: "Una clase online de 45 minutos",
    head: ["Bloque", "Qué compartes en pantalla", "Minutos"],
    rows: [
      ["Calentamiento", "Una pregunta personal del tema", "5"],
      ["Presentación", "Una pantalla con forma, uso y dos ejemplos", "8"],
      ["Práctica guiada", "Ejercicio interactivo con corrección inmediata", "12"],
      ["Conversación", "Preguntas abiertas o un escenario para recorrer", "15"],
      ["Cierre", "Tres errores anotados y una tarea corta", "5"],
    ],
  },
  "recursos-ele-gratis": {
    caption: "Seis tipos de recursos ELE gratis y qué esperar",
    head: ["Tipo", "Para qué sirve", "Dónde lo encuentras en SpanishCue"],
    rows: [
      ["Clase completa", "Una sesión entera con teoría, práctica y conversación", "Plan gratis (3 clases y 1 mundo 3D)"],
      ["Ficha imprimible", "Una actividad suelta de 10 a 20 minutos", "Material ELE: fichas gratis por nivel"],
      ["Ejercicio con soluciones", "Practicar y corregir una forma", "Material ELE: ejercicios"],
      ["Preguntas de conversación", "Calentamiento o cierre", "Preguntas de conversación por nivel"],
      ["Audio", "Comprensión auditiva con transcripción", "Material ELE: audios"],
      ["Herramienta", "Practicar verbos fuera de clase", "Entrenador de conjugación gratis"],
    ],
  },
  "como-ensenar-el-subjuntivo": {
    caption: "Qué subjuntivo enseñar en cada nivel",
    head: ["Nivel", "Uso", "Ejemplo"],
    rows: [
      ["B1", "Deseos y reacciones", "Espero que vengas. Me alegra que estés bien."],
      ["B1", "Opinión negada", "No creo que llueva."],
      ["B2", "Hipótesis con imperfecto de subjuntivo", "Si tuviera tiempo, viajaría más."],
      ["B2", "Relativas con antecedente desconocido", "Busco un piso que tenga terraza."],
      ["C1", "Concesivas y matices", "Aunque lo diga él, no me lo creo."],
    ],
  },
  "como-ensenar-indefinido-e-imperfecto": {
    caption: "Indefinido o imperfecto: la historia y el escenario",
    head: ["Tiempo", "Qué cuenta", "Ejemplo"],
    rows: [
      ["Indefinido", "Lo que pasó: acciones terminadas que hacen avanzar la historia", "Llegué, abrí la puerta y vi el regalo."],
      ["Imperfecto", "El escenario: descripción, contexto y hábitos", "Era tarde, llovía y no había nadie."],
      ["Los dos juntos", "Una acción que interrumpe una situación", "Leía cuando sonó el teléfono."],
      ["Imperfecto", "Costumbres del pasado", "De niño jugaba en la calle."],
    ],
  },
  "actividades-de-navidad-para-clase-de-espanol": {
    caption: "Actividades de Navidad por nivel",
    head: ["Nivel", "Actividad tipo", "Lengua que practica"],
    rows: [
      ["A1", "Vocabulario de la fiesta con imágenes y preguntas sí/no", "Presente y léxico básico"],
      ["A2", "Contar cómo fue la Navidad del año pasado", "Indefinido e imperfecto"],
      ["B1", "Deseos para el año que viene", "Presente de subjuntivo (espero que…)"],
      ["B2", "Debate: consumo y tradiciones", "Opinión, matices y conectores"],
    ],
  },
};
