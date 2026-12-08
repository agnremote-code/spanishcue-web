// Vivir en la ciudad · A0: your street, your home, getting around, eating out, your people
// and your ideal city, with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t('La ciudad es el lugar donde pasa tu vida. Hablas de tu calle, tu casa, tu gente y la ciudad de tus sueños.', 'The city is the place where your life happens. You talk about your street, your home, your people and the city of your dreams.'),
  categorias: [
    {
      icon: '🏘️', title: t('Mi calle', 'My street'),
      questions: [
        t('¿Qué tienda de tu calle visitas más?', 'Which shop on your street do you visit most?'),
        t('¿Qué sonido escuchas desde tu ventana?', 'What sound do you hear from your window?'),
        t('¿Cómo es la calle donde vives?', 'What is the street where you live like?'),
        t('¿Quién te dice «buenos días» en tu calle?', 'Who says «good morning» to you on your street?'),
        t('¿Qué ves primero cuando abres la puerta de la calle?', 'What do you see first when you open your front door?'),
      ],
      starters: [t('En mi calle hay…', 'On my street there is…'), t('Desde mi ventana escucho…', 'From my window I hear…'), t('Me saluda…', '… says hello to me')],
    },
    {
      icon: '🪟', title: t('Mi casa', 'My home'),
      questions: [
        t('¿Qué ventana de tu casa tiene la mejor vista?', 'Which window in your home has the best view?'),
        t('¿Qué rincón de tu casa nadie más puede tocar?', 'Which corner of your home can nobody else touch?'),
        t('¿Qué compras primero para tu casa si ganas un premio?', 'What do you buy first for your home if you win a prize?'),
        t('¿Qué planta, foto u objeto alegra tu casa?', 'What plant, photo or object makes your home happy?'),
        t('¿Quién duerme bajo tu mismo techo?', 'Who sleeps under the same roof as you?'),
      ],
      starters: [t('La mejor vista es…', 'The best view is…'), t('Mi lugar es…', 'My place is…'), t('Bajo mi techo duerme…', 'Under my roof sleeps…')],
    },
    {
      icon: '🚌', title: t('Moverme', 'Getting around'),
      questions: [
        t('¿Cómo llegas a tu trabajo o a tus clases?', 'How do you get to your work or your classes?'),
        t('¿Cuántos minutos viajas cada día?', 'How many minutes do you travel every day?'),
        t('¿Qué ves por la ventana del autobús o del tren?', 'What do you see through the bus or train window?'),
        t('¿Qué lugar de tu ciudad está lejos para ti?', 'Which place in your city is far for you?'),
        t('¿Adónde vas caminando con gusto?', 'Where do you happily go on foot?'),
      ],
      starters: [t('Voy en…', 'I go by…'), t('Viajo… minutos', 'I travel… minutes'), t('Camino a…', 'I walk to…')],
    },
    {
      icon: '☕', title: t('Comer y salir', 'Eating and going out'),
      questions: [
        t('¿Qué café de tu ciudad tiene tu mesa favorita?', 'Which café in your city has your favourite table?'),
        t('¿Qué comida venden en tu esquina?', 'What food do they sell on your corner?'),
        t('¿Adónde llevas a un amigo que visita tu ciudad?', 'Where do you take a friend who visits your city?'),
        t('¿Qué haces gratis en tu ciudad un sábado?', 'What do you do for free in your city on a Saturday?'),
        t('¿Qué mercado de tu ciudad tiene cosas ricas?', 'Which market in your city has tasty things?'),
      ],
      starters: [t('Mi mesa favorita está en…', 'My favourite table is at…'), t('En mi esquina venden…', 'On my corner they sell…'), t('Lo llevo a…', 'I take him or her to…')],
    },
    {
      icon: '👋', title: t('Mi gente aquí', 'My people here'),
      questions: [
        t('¿Con quién hablas en tu barrio?', 'Who do you talk to in your neighbourhood?'),
        t('¿Qué amigo puede llegar a tu casa caminando?', 'Which friend can walk to your home?'),
        t('¿En qué lugar de tu ciudad haces amigos?', 'Where in your city do you make friends?'),
        t('¿Qué vecino te presta cosas?', 'Which neighbour lends you things?'),
        t('¿Qué familiar tuyo vive lejos de ti?', 'Which relative of yours lives far from you?'),
      ],
      starters: [t('Hablo con…', 'I talk to…'), t('Hago amigos en…', 'I make friends at…'), t('Mi… vive en…', 'My… lives in…')],
    },
    {
      icon: '🌆', title: t('Mi ciudad ideal', 'My ideal city'),
      questions: [
        t('¿Qué tiene tu ciudad ideal?', 'What does your ideal city have?'),
        t('¿En qué ciudad del mundo te imaginas viviendo?', 'In which city in the world do you imagine yourself living?'),
        t('¿Qué quieres cerca de tu casa: playa, montaña o río?', 'What do you want near your home: beach, mountains or a river?'),
        t('¿Qué tienda, parque o tren necesita tu ciudad?', 'What shop, park or train does your city need?'),
        t('¿Qué es mejor para ti: mucha gente o mucha calma?', 'What is better for you: lots of people or lots of calm?'),
      ],
      starters: [t('Mi ciudad ideal tiene…', 'My ideal city has…'), t('Me imagino en…', 'I imagine myself in…'), t('Mi ciudad necesita…', 'My city needs…')],
    },
  ],
};
