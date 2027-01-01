// Página en blanco · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Página en blanco es solo el punto de partida: el teléfono, el frío, los taxis, las sopas, el parque y el primer día del año. Arranca una hoja y habla de tu vida.", "A blank page is only the starting point: phones, the cold, taxis, soups, the park and the first day of the year. Tear off a page and talk about your life."),
  categorias: [
    {
      icon: "📱", title: t("El teléfono", "Phones"),
      questions: [
        t("¿Apagas el móvil alguna noche?", "Do you ever switch your mobile off at night?"),
        t("¿Cuántos chats de grupo tienes en el móvil?", "How many group chats do you have on your mobile?"),
        t("¿Duermes con el teléfono al lado de la almohada?", "Do you sleep with your phone next to your pillow?"),
        t("¿Qué aplicación abres primero al despertarte?", "Which app do you open first when you wake up?"),
        t("¿Usas el teléfono mientras comes?", "Do you use your phone while you eat?"),
      ],
      starters: [t("Llamo a…", "I call…"), t("Mi fondo de pantalla es…", "My wallpaper is…"), t("Por la mañana abro…", "In the morning I open…")],
    },
    {
      icon: "🧣", title: t("El frío", "The cold"),
      questions: [
        t("¿Tienes una bufanda o un gorro favorito?", "Do you have a favourite scarf or hat?"),
        t("¿Pones la calefacción muy alta en casa?", "Do you turn the heating up high at home?"),
        t("¿Abres la ventana por la mañana aunque hace frío?", "Do you open the window in the morning even when it is cold?"),
        t("¿Qué haces en casa una tarde de mucho frío?", "What do you do at home on a very cold afternoon?"),
        t("¿Duermes con calcetines cuando hace frío?", "Do you sleep in socks when it is cold?"),
      ],
      starters: [t("Cuando hace frío, me pongo…", "When it is cold, I wear…"), t("En invierno tomo…", "In winter I drink…"), t("El mes más frío es…", "The coldest month is…")],
    },
    {
      icon: "🚕", title: t("Los taxis", "Taxis"),
      questions: [
        t("¿Vas en taxi al aeropuerto o en tren?", "Do you go to the airport by taxi or by train?"),
        t("¿Hablas con el taxista durante el viaje?", "Do you talk to the taxi driver during the ride?"),
        t("¿De qué color son los taxis de tu ciudad?", "What colour are the taxis in your city?"),
        t("¿Cuánto cuesta un taxi desde el aeropuerto hasta tu casa?", "How much is a taxi from the airport to your home?"),
        t("¿Te mareas en el asiento de atrás de un taxi?", "Do you get carsick in the back seat of a taxi?"),
      ],
      starters: [t("Tomo un taxi cuando…", "I take a taxi when…"), t("Los taxis de mi ciudad son…", "The taxis in my city are…"), t("Con el taxista, yo…", "With the driver, I…")],
    },
    {
      icon: "🍲", title: t("Las sopas", "Soups"),
      questions: [
        t("¿Haces sopa con las verduras que sobran?", "Do you make soup with leftover vegetables?"),
        t("¿Qué sopa te recuerda a tu infancia?", "Which soup reminds you of your childhood?"),
        t("¿Pones queso o limón en tu sopa?", "Do you put cheese or lemon in your soup?"),
        t("¿Tomas la sopa muy caliente o templada?", "Do you have your soup very hot or lukewarm?"),
        t("¿La sopa de tu abuela es verde, roja o amarilla?", "Is your grandmother's soup green, red or yellow?"),
      ],
      starters: [t("Mi sopa favorita es…", "My favourite soup is…"), t("La mejor sopa la hace…", "The best soup is made by…"), t("Cuando estoy enfermo, tomo…", "When I am ill, I have…")],
    },
    {
      icon: "🌳", title: t("El parque", "The park"),
      questions: [
        t("¿Corres o paseas en un parque?", "Do you run or walk in a park?"),
        t("¿Hay patos o palomas en tu parque favorito?", "Are there ducks or pigeons in your favourite park?"),
        t("¿Lees un libro en un banco del parque?", "Do you read a book on a park bench?"),
        t("¿Qué te gusta mirar sentado en un banco del parque?", "What do you like to watch sitting on a park bench?"),
        t("¿Tu parque favorito es grande o pequeño?", "Is your favourite park big or small?"),
      ],
      starters: [t("El parque de mi barrio se llama…", "The park in my neighbourhood is called…"), t("En el parque, yo…", "In the park, I…"), t("Desde el banco, miro…", "From the bench, I watch…")],
    },
    {
      icon: "🎆", title: t("El primer día del año", "New Year's Day"),
      questions: [
        t("¿Dónde pasas normalmente el uno de enero?", "Where do you usually spend the first of January?"),
        t("¿Comes uvas a medianoche el último día del año?", "Do you eat grapes at midnight on the last day of the year?"),
        t("¿Haces una foto de la primera mañana del año?", "Do you take a photo of the first morning of the year?"),
        t("¿Haces limpieza en casa antes del año nuevo?", "Do you clean your home before the new year?"),
        t("¿Con quién brindas a las doce?", "Who do you toast with at midnight?"),
      ],
      starters: [t("El uno de enero, yo…", "On the first of January, I…"), t("Este año quiero aprender…", "This year I want to learn…"), t("Le mando un mensaje a…", "I send a message to…")],
    },
  ],
};
