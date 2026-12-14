// Dormir es un lujo · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Dormir bien es un lujo, y hay muchos más: descansar, el desayuno, las vacaciones, tu teléfono, tus aficiones y los lugares bonitos. Preguntas cortas sobre tu vida.", "Sleeping well is a luxury, and there are many more: resting, breakfast, holidays, your phone, your hobbies and beautiful places. Short questions about your life."),
  categorias: [
    {
      icon: "😴", title: t("Descansar", "Resting"),
      questions: [
        t("¿Qué haces cuando te despiertas muy temprano un domingo?", "What do you do when you wake up very early on a Sunday?"),
        t("¿Qué almohada o manta te gusta para dormir?", "Which pillow or blanket do you like for sleeping?"),
        t("¿Qué haces para descansar diez minutos en el trabajo?", "What do you do to rest ten minutes at work?"),
        t("¿Qué ritual pequeño haces antes de apagar la luz?", "What small ritual do you do before turning off the light?"),
        t("¿Qué lugar fuera de casa es bueno para una siesta?", "Which place outside home is good for a nap?"),
      ],
      starters: [t("Duermo…", "I sleep…"), t("Para descansar…", "To rest…"), t("Me gusta dormir con…", "I like sleeping with…")],
    },
    {
      icon: "☕", title: t("Desayuno", "Breakfast"),
      questions: [
        t("¿Qué desayunas un martes normal?", "What do you have for breakfast on a normal Tuesday?"),
        t("¿Qué taza usas para tu bebida de la mañana?", "Which mug do you use for your morning drink?"),
        t("¿Qué desayuno de hotel te encanta?", "Which hotel breakfast do you love?"),
        t("¿Con quién desayunas los domingos?", "Who do you have breakfast with on Sundays?"),
        t("¿Qué pan o cereal compras siempre?", "Which bread or cereal do you always buy?"),
      ],
      starters: [t("Desayuno…", "For breakfast I have…"), t("Por la mañana tomo…", "In the morning I drink…"), t("Siempre compro…", "I always buy…")],
    },
    {
      icon: "🧳", title: t("Vacaciones", "Holidays"),
      questions: [
        t("¿Qué olvidas casi siempre cuando haces la maleta?", "What do you almost always forget when you pack?"),
        t("¿Qué hotel, camping o casa rural recuerdas?", "Which hotel, campsite or country house do you remember?"),
        t("¿Qué souvenir tienes en tu casa?", "Which souvenir do you have at home?"),
        t("¿Qué mes eliges para descansar del trabajo?", "Which month do you choose to rest from work?"),
        t("¿Qué isla quieres conocer algún día?", "Which island do you want to visit one day?"),
      ],
      starters: [t("En mi maleta llevo…", "In my suitcase I take…"), t("Prefiero… porque…", "I prefer… because…"), t("Quiero visitar…", "I want to visit…")],
    },
    {
      icon: "📱", title: t("Mi teléfono", "My phone"),
      questions: [
        t("¿Qué aplicación borras y vuelves a instalar?", "Which app do you delete and install again?"),
        t("¿Qué foto de tu teléfono enseñas a todo el mundo?", "Which photo on your phone do you show everyone?"),
        t("¿A quién llamas por teléfono, no por mensaje?", "Who do you phone instead of texting?"),
        t("¿Qué fondo de pantalla tienes ahora?", "Which wallpaper do you have now?"),
        t("¿Qué tono suena cuando te llaman?", "Which ringtone plays when someone calls you?"),
      ],
      starters: [t("Primero abro…", "First I open…"), t("Llamo a…", "I call…"), t("Por la noche el teléfono está…", "At night the phone is…")],
    },
    {
      icon: "🎯", title: t("Aficiones", "Hobbies"),
      questions: [
        t("¿Qué afición tienes desde hace años?", "Which hobby have you had for years?"),
        t("¿Qué colección tienes o quieres tener?", "Which collection do you have or want to have?"),
        t("¿Qué juego del teléfono o de mesa te gusta?", "Which phone or board game do you like?"),
        t("¿Qué haces con las manos para relajarte: pintar, cocinar, coser?", "What do you do with your hands to relax: paint, cook, sew?"),
        t("¿Qué clase quieres tomar este año?", "Which class do you want to take this year?"),
      ],
      starters: [t("Desde hace años…", "For years…"), t("Colecciono…", "I collect…"), t("Quiero tomar una clase de…", "I want to take a class in…")],
    },
    {
      icon: "🌄", title: t("Lugares bonitos", "Beautiful places"),
      questions: [
        t("¿Qué montaña o volcán de tu país quieres subir?", "Which mountain or volcano in your country do you want to climb?"),
        t("¿Qué paisaje de tu país recomiendas?", "Which landscape in your country do you recommend?"),
        t("¿Desde dónde ves el mejor atardecer?", "Where do you watch the best sunset from?"),
        t("¿Qué edificio famoso quieres ver en persona?", "Which famous building do you want to see in person?"),
        t("¿Qué jardín o plaza bonita visitas con amigos?", "Which nice garden or square do you visit with friends?"),
      ],
      starters: [t("Cerca de mi casa…", "Near my home…"), t("Recomiendo…", "I recommend…"), t("Quiero ver…", "I want to see…")],
    },
  ],
};
