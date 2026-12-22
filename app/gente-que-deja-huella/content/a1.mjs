// Gente que deja huella · A1: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de la vida: alguien que admiras, los aeropuertos, las propinas, los bares, los ríos y lagos, y los cuentos. Abre un sello y cuenta tu experiencia.", "Six life topics: someone you admire, airports, tips, bars, rivers and lakes, and stories. Open a stamp and share your experience."),
  categorias: [
    {
      icon: "🌟", title: t("Alguien que admiras", "Someone you admire"),
      questions: [
        t("¿Qué tía o tío tuyo es muy divertido?", "Which aunt or uncle of yours is very funny?"),
        t("¿Qué abuela o abuelo cocina como nadie?", "Which grandmother or grandfather cooks like nobody else?"),
        t("¿Qué amigo tuyo es muy valiente?", "Which friend of yours is very brave?"),
        t("¿Qué persona famosa te parece una buena persona?", "Which famous person seems like a good person to you?"),
        t("¿Qué palabra de tu abuela usas todavía?", "Which word of your grandmother's do you still use?"),
      ],
      starters: [t("Admiro a…", "I admire…"), t("Le pido consejo a…", "I ask … for advice"), t("Hago igual que…", "I do the same as…")],
    },
    {
      icon: "🛫", title: t("Los aeropuertos", "Airports"),
      questions: [
        t("¿Qué haces en el aeropuerto mientras esperas tu vuelo?", "What do you do at the airport while you wait for your flight?"),
        t("¿Duermes bien en los asientos del aeropuerto?", "Can you sleep well on airport seats?"),
        t("¿Qué aeropuerto conoces que es bonito o muy feo?", "Which airport do you know that is pretty or very ugly?"),
        t("¿Qué despedida en un aeropuerto recuerdas bien?", "Which goodbye at an airport do you remember well?"),
        t("¿Qué comes o compras antes de subir al avión?", "What do you eat or buy before you get on the plane?"),
      ],
      starters: [t("En el aeropuerto…", "At the airport…"), t("Siempre llego…", "I always arrive…"), t("Me espera…", "… waits for me")],
    },
    {
      icon: "💶", title: t("Las propinas", "Tips"),
      questions: [
        t("¿Das propina al peluquero o al taxista?", "Do you tip the hairdresser or the taxi driver?"),
        t("¿Qué trabajos viven de las propinas en tu país?", "Which jobs live off tips in your country?"),
        t("¿A quién le das propina además de a los camareros?", "Who do you tip apart from waiters?"),
        t("¿Qué hace un camarero para recibir una buena propina?", "What does a waiter do to get a good tip?"),
        t("¿Qué piensas de pagar la propina con tarjeta?", "What do you think about paying the tip by card?"),
      ],
      starters: [t("En mi país la propina…", "In my country the tip…"), t("Dejo propina cuando…", "I leave a tip when…"), t("Me parece…", "I think it is…")],
    },
    {
      icon: "🍻", title: t("Los bares", "Bars"),
      questions: [
        t("¿Cómo se llama tu bar favorito y qué pides allí?", "What is your favourite bar called and what do you order there?"),
        t("¿Qué camarero de un bar te conoce por tu nombre?", "Which bar waiter knows you by your name?"),
        t("¿Prefieres un bar tranquilo o un bar con música alta?", "Do you prefer a quiet bar or a bar with loud music?"),
        t("¿A qué hora abren y cierran los bares en tu país?", "What time do bars open and close in your country?"),
        t("¿Qué música ponen en tu bar preferido?", "What music do they play in your favourite bar?"),
      ],
      starters: [t("Mi bar favorito es…", "My favourite bar is…"), t("Voy con…", "I go with…"), t("Siempre pido…", "I always order…")],
    },
    {
      icon: "🏞️", title: t("Los ríos y lagos", "Rivers and lakes"),
      questions: [
        t("¿Qué río pasa por tu ciudad o cerca de ella?", "Which river runs through your city or near it?"),
        t("¿Te bañas en un lago o prefieres la piscina?", "Do you swim in a lake or do you prefer the pool?"),
        t("¿Qué haces un día de verano al lado de un río?", "What do you do on a summer day next to a river?"),
        t("¿Qué lago bonito quieres visitar algún día?", "Which beautiful lake do you want to visit one day?"),
        t("¿Sabes remar o navegar en una barca?", "Can you row or sail a boat?"),
      ],
      starters: [t("Cerca de mi ciudad hay…", "Near my city there is…"), t("Al lado del río…", "Next to the river…"), t("Quiero visitar…", "I want to visit…")],
    },
    {
      icon: "📖", title: t("Los cuentos", "Stories"),
      questions: [
        t("¿Qué cuento te leían cuando eras pequeño?", "Which story did people read to you when you were little?"),
        t("¿Qué abuelo o abuela inventaba cuentos para ti?", "Which grandfather or grandmother made up stories for you?"),
        t("¿Qué personaje de cuento te daba miedo?", "Which story character scared you?"),
        t("¿Qué final de cuento cambiarías hoy?", "Which story ending would you change today?"),
        t("¿Qué cuento quieres contar a un niño hoy?", "Which story do you want to tell a child today?"),
      ],
      starters: [t("Mi cuento favorito era…", "My favourite story was…"), t("Me contaba cuentos…", "… told me stories"), t("En mi país todos conocen…", "In my country everyone knows…")],
    },
  ],
};
