import { SITE_CLASS_COUNT, CENTRO_TEACHERS, CENTRO_STUDENTS, PRICE_LABELS } from "../site-facts";
import type { Metadata } from 'next';
import { env } from 'cloudflare:workers';
import { headers } from 'next/headers';
import Link from 'next/link';
import { localeFromHeaders } from '../i18n/messages';
import LanguageSwitcher from '../i18n/LanguageSwitcher';
import { SpanishCueBrand, SpanishCueFooter } from '../SpanishCueBrand';
import AudienceSwitch from '../audience/AudienceSwitch';
import TrackedLink from '../audience/TrackedLink';
import { canonicalUrl } from '../seo';
import DemoForm from './DemoForm';
import WhatsAppFloat from './WhatsAppFloat';
import { lessons } from '../lesson-catalog';
import { demoStorageReady } from './demo-service';
import { institutionsReady } from '../../db/institutions';
import { publicContactEmail } from '../legal/operator';
import './style.css';

export const dynamic = 'force-dynamic';

const metadataCopy = {
  es: { title: 'SpanishCue para academias de español | Clases interactivas y mundos 3D', description: 'Una biblioteca de clases de español listas para tu equipo docente: gramática, conversación y mundos 3D. Solicita una demo para tu academia.' },
  en: { title: 'SpanishCue for Spanish Language Schools | Interactive Lessons & 3D Worlds', description: 'A ready-to-teach Spanish lesson library for your teaching team: grammar, conversation and 3D worlds. Request a demo for your school.' },
};

export async function generateMetadata(): Promise<Metadata> {
  const copy = metadataCopy[localeFromHeaders(await headers())];
  return { ...copy, alternates: { canonical: canonicalUrl('/academias') }, robots: { index: true, follow: true }, openGraph: { ...copy, url: canonicalUrl('/academias'), type: 'website', siteName: 'SPANISHCUE', images: [{ url: 'https://spanishcue.com/brand/campaign/noche-demo-poster.webp', width: 1280, height: 720 }] } };
}

export default async function Academias() {
  const locale = localeFromHeaders(await headers());
  const es = locale === 'es';
  const formReady = await demoStorageReady(env.DB);
  const panelReady = await institutionsReady(env.DB);
  const contactEmail = publicContactEmail(env);
  const lessonCount = SITE_CLASS_COUNT;
  const grammarCount = lessons.filter(lesson => lesson.category === 'Gramática').length;
  const worlds = [
    { href: '/demo/noche-abierta', image: '/noche-abierta/portada.webp', title: 'Noche abierta', free: true, body: es ? 'Una ciudad de noche para conversar y escuchar. El centro es gratis.' : 'A city at night for speaking and listening. The centre is free.' },
    { href: '/demo/hospital-san-casi-vivo', image: '/hospital-san-casi-vivo/portada.webp', title: 'Hospital San Casi Vivo', free: true, body: es ? 'Un hospital con humor negro, de principiante a C2. La recepción es gratis.' : 'A darkly funny hospital, from beginner to C2. The reception is free.' },
    { href: '/el-reino-de-la-rosa-dormida', image: '/reino/portada.webp', title: 'El reino de la rosa dormida', free: false, body: es ? 'Una aventura de fantasía con misiones y hechizos para conversar.' : 'A fantasy adventure with quests and spells to talk about.' },
    { href: '/madrid-infectada', image: '/madrid-infectada/portada.webp', title: 'Madrid infectada', free: false, body: es ? 'Una ciudad tomada por zombis: decide, negocia y sobrevive en español.' : 'A city overrun by zombies: decide, negotiate and survive in Spanish.' },
    { href: '/mas-alla', image: '/mas-alla/portada.webp', title: 'Más allá', free: false, body: es ? 'Cielo e infierno en 3D: preguntas profundas sobre la vida, para adultos.' : 'Heaven and hell in 3D: deep questions about life, for adults.' },
    { href: '/vuelo-cancelado', image: '/vuelo-cancelado/portada.webp', title: 'Vuelo cancelado', free: false, body: es ? 'Una noche entera en un aeropuerto en 3D: español real para viajar, reclamar y negociar.' : 'A whole night in a 3D airport: real Spanish for travelling, complaining and negotiating.' },
    { href: '/el-consorcio', image: '/el-consorcio/portada.webp', title: 'El consorcio', free: false, body: es ? 'Un edificio de Buenos Aires en 3D: vecinos, quejas y una asamblea para negociar en español.' : 'A Buenos Aires apartment building in 3D: neighbours, complaints and a meeting to negotiate in Spanish.' },
    { href: '/la-boda', image: '/la-boda/portada.webp', title: 'La boda', free: false, body: es ? 'Una boda en una estancia, del atardecer al amanecer: celebrar, aconsejar y dar el brindis en español.' : 'A wedding at a country estate, from sunset to dawn: celebrate, give advice and make the toast in Spanish.' },
    { href: '/el-mundo-en-blanco', image: '/el-mundo-en-blanco/portada.webp', title: 'El mundo en blanco', free: false, body: es ? 'Un mundo de papel sin tinta en 3D: doce seres de origami, doce preguntas profundas, y el color vuelve con cada respuesta.' : 'A paper world with no ink, in 3D: twelve origami beings, twelve deep questions, and colour returns with every answer.' },
    { href: '/el-tren-de-las-2340', image: '/el-tren-de-las-2340/portada.webp', title: 'El tren de las 23:40', free: false, body: es ? 'Un tren nocturno que cruza los Andes en 3D: una novelista desaparece y tú investigas en español.' : 'A night train across the Andes in 3D: a novelist vanishes and you investigate in Spanish.' },
    { href: '/hr-crisis', image: '/hr-crisis/portada.webp', title: 'HR Crisis', free: false, body: es ? 'Una empresa caótica en 3D: entrevistas, quejas, nóminas con errores y una crisis final, todo en español.' : 'A chaotic company in 3D: job interviews, complaints, payroll errors and a final crisis, all solved in Spanish.' },
    { href: '/la-casa-del-reality', image: '/la-casa-del-reality/portada.webp', title: 'La casa', free: false, body: es ? 'Una noche dentro de un reality show en 3D: alianzas, nominaciones y un confesionario con las preguntas más personales.' : 'A night inside a reality-show house in 3D: alliances, nominations and a confessional with the most personal questions.' },
    { href: '/ultimo-crucero', image: '/ultimo-crucero/portada.webp', title: 'Último crucero', free: false, body: es ? 'La última noche de un viejo transatlántico en plena tormenta, en 3D: despedidas, miedos y lo que de verdad importa, en español.' : 'The last night of an old ocean liner in a storm, in 3D: goodbyes, fears and what really matters, in Spanish.' },
    { href: '/objetos-perdidos', image: '/objetos-perdidos/portada.webp', title: 'Objetos perdidos', free: false, body: es ? 'El turno de noche en una oficina de objetos perdidos en 3D: reclamos absurdos, pequeños misterios y dueños que esperan, en español.' : 'The night shift at a lost-and-found office in 3D: absurd claims, small mysteries and owners to reunite with their things, all in Spanish.' },
    { href: '/lluvia-de-estrellas', image: '/lluvia-de-estrellas/portada.webp', title: 'Lluvia de estrellas', free: false, body: es ? 'Una noche en un camping del desierto bajo la mayor lluvia de estrellas en sesenta años, en 3D: miedos, deseos y humor, en español.' : 'A night at a desert campsite under the biggest meteor shower in sixty years, in 3D: fears, wishes and humour, in Spanish.' },
    { href: '/estudio-de-tatuajes', image: '/estudio-de-tatuajes/portada.webp', title: 'Tinta Brava', free: false, body: es ? 'Un sábado en la recepción de un estudio de tatuajes en 3D: clientes con historias, decisiones para siempre y mucho humor, en español.' : 'A Saturday at the front desk of a tattoo studio in 3D: clients with stories, decisions for life and plenty of humour, all in Spanish.' },
    { href: '/la-vendimia', image: '/la-vendimia/portada.webp', title: 'La vendimia', free: false, body: es ? 'El último día de la vendimia en una bodega familiar, en 3D, con una tormenta en camino: trabajo, familia y decisiones, en español.' : 'The last day of the grape harvest at a family winery in 3D, with a storm on the way: work, family and hard choices, in Spanish.' },
    { href: '/navidad-calle-de-la-estrella', image: '/navidad-calle-de-la-estrella/portada.webp', title: 'Nochebuena en la Calle de la Estrella', free: false, body: es ? 'Una Nochebuena en 3D en una calle mágica, mitad nevada y mitad en verano, donde cada casa celebra como un país distinto, en español.' : 'Christmas Eve in 3D on a magical street, half snowy and half summer, where every house celebrates like a different country, in Spanish.' },
    { href: '/nochevieja-cuenta-atras-2027', image: '/nochevieja-cuenta-atras-2027/portada.webp', title: 'Nochevieja', free: false, body: es ? 'La última noche de 2026 en 3D, de la plaza del reloj a la azotea de los vecinos: tradiciones, deseos y despedidas hasta las doce campanadas, en español.' : 'The last night of 2026 in 3D, from the clock-tower square to the neighbours’ rooftop: traditions, wishes and farewells until the twelve chimes, in Spanish.' },
    { href: '/gimnasio-la-estacion', image: '/gimnasio-la-estacion/portada.webp', title: 'Gimnasio La Estación', free: false, body: es ? 'Un gimnasio en una estación de tren de 1912, en 3D: el alumno es el entrenador personal y da instrucciones, corrige y motiva a dieciocho clientes, en español.' : 'A gym inside a 1912 railway station, in 3D: the student is the personal trainer who gives instructions, corrects and motivates eighteen clients, in Spanish.' },
    { href: '/refugio-de-montana', image: '/refugio-de-montana/portada.webp', title: 'Refugio de montaña', free: false, body: es ? 'Una noche de invierno en un refugio de los Andes, en 3D: un alud corta la carretera y treinta y cinco viajeros comparten veinticuatro camas hasta el amanecer, en español.' : 'A winter night in a mountain refuge in the Andes, in 3D: an avalanche cuts the road and thirty-five travellers share twenty-four beds until dawn, in Spanish.' },
    { href: '/noche-de-los-museos', image: '/noche-de-los-museos/portada.webp', title: 'La Noche de los Museos', free: false, body: es ? 'Una noche en un gran museo, en 3D: abre gratis hasta las tres de la madrugada y el alumno hace de guía para dieciocho visitantes con una historia, en español.' : 'A night in a great museum, in 3D: it opens free until three in the morning and the student is the guide for eighteen visitors with a story, in Spanish.' },
    { href: '/primer-dia-de-rebajas', image: '/primer-dia-de-rebajas/portada.webp', title: 'Primer día de rebajas', free: false, body: es ? 'El primer día de rebajas en unos grandes almacenes de 1924, en 3D: el alumno ayuda en atención al cliente con dieciocho problemas entre zapatos, abrigos, probadores y juguetes, en español.' : 'The first day of the January sales in a 1924 department store, in 3D: the student helps at the customer service desk with eighteen problems among shoes, coats, fitting rooms and toys, in Spanish.' },
    { href: '/sabado-en-el-mercado', image: '/sabado-en-el-mercado/portada.webp', title: 'Sábado en el mercado', free: false, body: es ? 'Una mañana de sábado en un mercado de abastos, en 3D: el mercado cumple ciento veinte años y el alumno ayuda a la administradora con dieciocho problemas entre los puestos, en español.' : 'A Saturday morning in a covered food market, in 3D: the market turns one hundred and twenty and the student helps the manager with eighteen problems among the stalls, in Spanish.' },
  ];
  const benefits = es ? [
    ['Una base común para tu equipo', 'Cada profesor encuentra los materiales en la misma biblioteca, organizados por nivel y tema.'],
    ['Más tiempo para enseñar', 'Explicaciones, práctica y conversación listas para abrir en pantalla. Menos materiales que preparar desde cero.'],
    ['Clases que invitan a participar', 'Mundos 3D, situaciones y preguntas para que el español se use durante la clase.'],
    ['Criterio docente, con mejores recursos', 'Tu equipo elige qué usar y cómo integrarlo en el programa de la academia.'],
  ] : [
    ['A common foundation for your team', 'Every teacher finds materials in the same library, organised by level and topic.'],
    ['More time for teaching', 'Explanations, practice and conversation ready to open on screen. Less material to build from scratch.'],
    ['Lessons that invite participation', '3D worlds, situations and questions that bring Spanish into the classroom.'],
    ['Your teaching approach, with better resources', 'Your team decides what to use and how it fits your school’s programme.'],
  ];
  const steps = es ? [
    ['Exploramos tu academia', 'Nos cuentas cuántos profesores tiene tu equipo, qué niveles enseña y cómo son sus clases.'],
    ['Lo probamos con una clase real', 'Recorremos los mundos 3D y los materiales que mejor encajan con tu equipo.'],
    ['Definimos el siguiente paso', 'Conversamos sobre accesos y licencias para tu academia, sin activar suscripciones automáticamente.'],
  ] : [
    ['We get to know your school', 'Tell us about your teachers, the levels you teach and how your classes work.'],
    ['We try a real lesson', 'Explore the 3D worlds and materials that best fit your team.'],
    ['We agree on the next step', 'Discuss access and licensing for your school, without starting subscriptions automatically.'],
  ];
  // Plan Centro (Ale, 2026-12-08: /academias uses the same Centro plan as /pricing). Spanish page only.
  const academyPlans = [
    [`Plan Centro · hasta ${CENTRO_TEACHERS} profesores`, PRICE_LABELS.es.centro, `Hasta ${CENTRO_STUDENTS} alumnos. Un solo pago al año para todo tu equipo.`],
    [`Más de ${CENTRO_TEACHERS} profesores`, 'A medida', 'Escríbenos y armamos el plan con tu academia.'],
  ];
  const faqs = es ? [
    ['¿Podemos probarlo antes de decidir?', 'Sí. Puedes explorar la demo 3D gratuita y solicitar una demostración centrada en las necesidades de tu academia.'],
    ['¿Sustituye nuestro programa de español?', 'Puedes utilizar la biblioteca como apoyo a tu programa. Tus profesores deciden qué materiales incorporar y en qué momento.'],
    ['¿Cada profesor utiliza su propia cuenta?', 'Sí. Las cuentas actuales son individuales. Los accesos y condiciones para equipos se consultan en la demo; no se comparten contraseñas.'],
    panelReady ? ['¿Hay un panel para administrar mi academia?', 'Sí. Registra tu academia en el panel, invita a tus profesores por email y ve quién forma parte del equipo. Las licencias para el acceso completo se acuerdan con SpanishCue después de la demo.'] : ['¿Ya existe un panel para administrar mi academia?', 'Todavía no. La gestión de instituciones, las invitaciones y la asignación de licencias desde un panel están pendientes de implementación. Puedes solicitar una demo y consultar las opciones de acceso actuales.'],
    ['¿Cuánto cuesta para una academia?', `Plan Centro: ${PRICE_LABELS.es.centro} para ${CENTRO_TEACHERS} profesores y hasta ${CENTRO_STUDENTS} alumnos. Para más de ${CENTRO_TEACHERS} profesores, escríbenos. Los planes de profesores independientes siguen disponibles.`],
  ] : [
    ['Can we try it before deciding?', 'Yes. Explore the free 3D demo and request a demonstration focused on your school’s needs.'],
    ['Does it replace our Spanish curriculum?', 'Use the library alongside your programme. Your teachers choose which materials to include and when.'],
    ['Does each teacher have their own account?', 'Yes. Current accounts are individual. Discuss team access and conditions during the demo; passwords are not shared.'],
    panelReady ? ['Is there a dashboard to manage my school?', 'Yes. Register your school in the dashboard, invite your teachers by email and see who is on your team. Licences for full access are agreed with SpanishCue after the demo.'] : ['Is there already a school administration dashboard?', 'Not yet. Institution management, invitations and licence assignment from a dashboard are pending implementation. Request a demo to discuss the access options available today.'],
    ['How much does it cost for a school?', 'There is no public institutional price. Ask about options for your team. Independent teacher plans and subscriptions remain available.'],
  ];
  const schema = { '@context': 'https://schema.org', '@type': 'WebPage', name: metadataCopy[locale].title, description: metadataCopy[locale].description, url: canonicalUrl('/academias'), inLanguage: locale, audience: { '@type': 'EducationalAudience', educationalRole: 'administrator' } };
  return <div className="academy-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <a className="skip-link" href="#academy-main">{es ? 'Ir al contenido' : 'Skip to content'}</a>
    <header className="academy-nav">
      <Link href="/" className="academy-brand" aria-label="SpanishCue"><SpanishCueBrand variant="compact" /></Link>
      <AudienceSwitch active="academy" />
      <div className="academy-nav-actions"><LanguageSwitcher />{panelReady && <Link href="/academias/panel" className="academy-nav-demo">{es ? 'Panel de academia' : 'School dashboard'}</Link>}<a href="#solicitar-demo" className="academy-nav-demo">{es ? 'Solicitar demo' : 'Request demo'} <span aria-hidden="true">↗</span></a></div>
    </header>
    <main id="academy-main">
      <section className="academy-hero academy-wrap">
        <div className="academy-hero-copy">
          <p className="academy-eyebrow"><span />{es ? 'PARA ACADEMIAS Y EQUIPOS DOCENTES' : 'FOR LANGUAGE SCHOOLS & TEACHING TEAMS'}</p>
          <h1>{es ? <>Tu equipo enseña.<br /><em>SpanishCue prepara el escenario.</em></> : <>Your team teaches.<br /><em>SpanishCue sets the scene.</em></>}</h1>
          <p className="academy-lead">{es ? 'Una biblioteca de clases de español listas para abrir, con mundos 3D y actividades interactivas. Tu equipo, con más recursos y más tiempo para enseñar.' : 'Ready-to-teach Spanish lessons, 3D worlds and interactive activities in one library. Give your team more resources and more time to teach.'}</p>
          <div className="academy-actions"><TrackedLink className="academy-primary" href="#solicitar-demo" event="cta_click" placement="academy_hero_demo">{es ? 'Solicitar una demo' : 'Request a demo'} <span aria-hidden="true">↗</span></TrackedLink><a className="academy-text-link" href="#producto">{es ? 'Ver el producto' : 'See the product'} ↓</a></div>
          <p className="academy-reassurance">{es ? 'Para escuelas de español, institutos y profesores independientes.' : 'For Spanish schools, language institutes and independent teachers.'}</p>
        </div>
        <div className="academy-showcase" id="producto">
          <div className="academy-showcase-top"><span><i /> SPANISHCUE / {es ? 'UNA CLASE REAL' : 'A REAL LESSON'}</span><b>3D</b></div>
          <video autoPlay muted loop playsInline preload="auto" poster="/brand/campaign/noche-tour-poster.webp" aria-label={es ? 'Vídeo del mundo 3D Noche abierta en SpanishCue' : 'Video of SpanishCue’s Noche abierta 3D world'}><source src="/brand/campaign/noche-tour.webm" type="video/webm" /><source src="/brand/campaign/noche-tour.mp4" type="video/mp4" /></video>
          <div className="academy-showcase-bottom"><div><small>{es ? 'CONVERSACIÓN + ESCUCHA' : 'CONVERSATION + LISTENING'}</small><h2>Noche abierta</h2></div><Link href="/demo/noche-abierta" aria-label={es ? 'Abrir demo gratuita de Noche abierta' : 'Open the free Noche abierta demo'}>↗</Link></div>
          <p className="academy-video-note">{es ? 'Grabación del producto. Abre la demo para recorrer la ciudad.' : 'Product recording. Open the demo to explore the city.'}</p>
        </div>
      </section>
      <section className="academy-facts academy-wrap" aria-label={es ? 'Recursos disponibles' : 'Available resources'}>
        <div><b>{lessonCount}</b><span>{es ? 'clases en la biblioteca' : 'lessons in the library'}</span></div><div><b>3D</b><span>{es ? 'mundos interactivos' : 'interactive worlds'}</span></div><div><b>{es ? 'Por nivel' : 'By level'}</b><span>{es ? 'gramática y conversación' : 'grammar and conversation'}</span></div><p>{es ? 'Una biblioteca común. La personalidad de cada profesor.' : 'One shared library. Every teacher’s own approach.'}</p>
      </section>
      <section className="academy-section academy-wrap" aria-labelledby="academy-benefits-title">
        <div className="academy-section-heading"><p className="academy-eyebrow">{es ? 'PARA QUIEN COORDINA. PARA QUIEN ENSEÑA.' : 'FOR COORDINATORS. FOR TEACHERS.'}</p><h2 id="academy-benefits-title">{es ? <>Mejores recursos.<br /><em>Un equipo con más posibilidades.</em></> : <>Better resources.<br /><em>More possibilities for your team.</em></>}</h2></div>
        <div className="academy-benefit-grid">{benefits.map(([title, body], i) => <article key={title}><span className="academy-card-number">0{i + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
      </section>
      <section className="academy-product-section" aria-labelledby="academy-library-title"><div className="academy-wrap academy-section">
        <div className="academy-section-heading"><p className="academy-eyebrow">{es ? 'ABRE. EXPLORA. ENSEÑA.' : 'OPEN. EXPLORE. TEACH.'}</p><h2 id="academy-library-title">{es ? 'El material ya está aquí.' : 'The materials are already here.'}</h2><p>{es ? 'Explora recursos del producto actual antes de solicitar tu demo institucional.' : 'Explore resources from the current product before requesting your school demo.'}</p></div>
        <div className="academy-resource-grid">
          <Link href="/demo/noche-abierta" className="academy-resource"><img src="/noche-abierta/portada.webp" alt={es ? 'Vista del mundo Noche abierta' : 'View of the Noche abierta world'} width="720" height="450" loading="lazy" /><div><small>{es ? 'MUNDO 3D · DEMO GRATUITA' : '3D WORLD · FREE DEMO'}</small><h3>Noche abierta <span>↗</span></h3><p>{es ? 'Una ciudad para conversar y escuchar español.' : 'A city for speaking and listening in Spanish.'}</p></div></Link>
          <Link href="/la-fabrica-de-los-nombres" className="academy-resource"><img src="/lp/fabrica.webp" alt={es ? 'Portada de La Fábrica de los Nombres' : 'La Fábrica de los Nombres lesson cover'} width="720" height="450" loading="lazy" /><div><small>{es ? 'GRAMÁTICA · CLASE GRATUITA' : 'GRAMMAR · FREE LESSON'}</small><h3>{es ? 'Gramática en acción' : 'Grammar in action'} <span>↗</span></h3><p>{es ? 'Explicaciones y práctica en una clase visual.' : 'Explanations and practice in a visual lesson.'}</p></div></Link>
        </div>
        <Link className="academy-text-link" href="/#library-results">{es ? 'Explorar toda la biblioteca' : 'Explore the full library'} →</Link>
      </div></section>
      <section className="academy-worlds" aria-labelledby="academy-worlds-title"><div className="academy-wrap academy-section">
        <div className="academy-section-heading"><p className="academy-eyebrow">{es ? 'MUNDOS 3D' : '3D WORLDS'}</p><h2 id="academy-worlds-title">{es ? <>Tus alumnos no miran la clase.<br /><em>Entran en ella.</em></> : <>Your students don’t just watch the lesson.<br /><em>They step into it.</em></>}</h2><p>{es ? 'Cada mundo tiene modo Conversación y modo Comprensión auditiva, con niveles escritos aparte. El profesor guía desde la pantalla compartida.' : 'Each world has a Conversation mode and a Listening mode, with separately written levels. The teacher guides from the shared screen.'}</p></div>
        <div className="academy-world-grid">{worlds.map(world => <Link key={world.href} href={world.href} className="academy-world"><img src={world.image} alt="" width="640" height="360" loading="lazy" /><div><span className={world.free ? 'academy-tag free' : 'academy-tag'}>{world.free ? (es ? 'Prueba gratis' : 'Free to try') : 'PRO'}</span><h3>{world.title}</h3><p>{world.body}</p></div></Link>)}</div>
      </div></section>
      <section className="academy-section academy-wrap academy-grammar" aria-labelledby="academy-grammar-title">
        <div className="academy-grammar-copy"><p className="academy-eyebrow">{es ? 'GRAMÁTICA DE PRINCIPIANTE A C2' : 'GRAMMAR FROM BEGINNER TO C2'}</p><h2 id="academy-grammar-title">{es ? <>{grammarCount} clases de gramática,<br /><em>una por nivel.</em></> : <>{grammarCount} grammar lessons,<br /><em>one per level.</em></>}</h2><p>{es ? 'Primero se entiende, después se practica, se escucha, se conversa y se escribe. Cada clase tiene un modo para dar con profesor y otro para que el alumno avance por su cuenta.' : 'First understand, then practise, listen, speak and write. Every lesson has a mode for teaching with a teacher and another for students to work on their own.'}</p><Link className="academy-text-link" href="/gramatica/clase-inicial">{es ? 'Abrir la Clase inicial gratis' : 'Open the free first lesson'} →</Link></div>
        <div className="academy-grammar-cards" aria-hidden="true"><img src="/grammar-thumbnails/239.webp" alt="" width="640" height="360" loading="lazy" /><img src="/grammar-thumbnails/40.webp" alt="" width="640" height="360" loading="lazy" /></div>
      </section>
      <section className="academy-section academy-wrap" aria-labelledby="academy-steps-title">
        <div className="academy-section-heading"><p className="academy-eyebrow">{es ? 'EMPEZAMOS CON TU EQUIPO' : 'WE START WITH YOUR TEAM'}</p><h2 id="academy-steps-title">{es ? 'Del primer vistazo a tu próxima clase.' : 'From the first look to your next lesson.'}</h2></div>
        <ol className="academy-steps">{steps.map(([title, body], i) => <li key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{body}</p></li>)}</ol>
        <aside className="academy-status"><span className="academy-status-icon" aria-hidden="true">↗</span><div><h3>{es ? 'Accesos para tu equipo, con información clara.' : 'Team access, with clear expectations.'}</h3><p>{panelReady ? (es ? <>La biblioteca, las clases y el <Link href="/academias/panel">panel de academia</Link> ya están disponibles: registra tu academia e invita a tus profesores. Las licencias para el acceso completo se consultan en la demo.</> : <>The library, lessons and the <Link href="/academias/panel">school dashboard</Link> are available today: register your school and invite your teachers. Licences for full access are discussed during the demo.</>) : es ? 'La biblioteca, las clases y las cuentas individuales ya están disponibles. El panel institucional para invitar profesores y asignar licencias está pendiente de implementación. Consulta las opciones de acceso actuales en la demo.' : 'The library, lessons and individual accounts are available today. The institutional dashboard for inviting teachers and assigning licences is pending implementation. Discuss current access options during the demo.'}</p></div></aside>
      </section>
      {es && <section className="academy-section academy-wrap" id="precios" aria-labelledby="academy-pricing-title">
        <div className="academy-section-heading"><p className="academy-eyebrow">PLAN ACADEMIA</p><h2 id="academy-pricing-title">Un precio claro para todo tu equipo.</h2><p>Cada profesor tiene su propia cuenta con la biblioteca completa, los mundos 3D y el Homework para sus alumnos. Tú gestionas las plazas desde el panel de academia.</p></div>
        <ol className="academy-steps">
          {academyPlans.map(([title, price, body]) => <li key={title}><span>{price}</span><h3>{title}</h3><p>{body}</p></li>)}
        </ol>
        <aside className="academy-status"><span className="academy-status-icon" aria-hidden="true">↗</span><div><h3>14 días de prueba con tu equipo.</h3><p>{panelReady ? <>Registra tu academia en el <Link href="/academias/panel">panel de academia</Link>, invita a tus profesores y te activamos las plazas en menos de 24 horas.</> : <>Escríbenos desde el formulario y te activamos las plazas en menos de 24 horas.</>} Si después sigues, pagas por factura, con tarjeta o PayPal.</p></div></aside>
      </section>}
      <section className="academy-demo-section" id="solicitar-demo"><div className="academy-wrap academy-demo-layout">
        <div><p className="academy-eyebrow">{es ? 'HABLEMOS DE TU ACADEMIA' : 'LET’S TALK ABOUT YOUR SCHOOL'}</p><h2>{es ? <>La próxima experiencia<br />de tu equipo <em>empieza aquí.</em></> : <>Your team’s next<br />experience <em>starts here.</em></>}</h2><p>{es ? 'Cuéntanos qué necesita tu academia. Te mostraremos las clases y los mundos 3D que pueden encajar en tu programa.' : 'Tell us what your school needs. We will show you the lessons and 3D worlds that could fit your programme.'}</p><div className="academy-demo-note"><b>{es ? 'Una demo con propósito.' : 'A demo with purpose.'}</b><span>{es ? 'Producto real. Necesidades de tu equipo. Próximos pasos claros.' : 'Real product. Your team’s needs. Clear next steps.'}</span></div></div>
        {formReady ? <DemoForm es={es} /> : <div className="academy-form academy-demo-contact"><h3>{es ? 'Coordina una demo para tu academia.' : 'Arrange a demo for your school.'}</h3><p>{es ? 'Escríbenos con tu nombre, el nombre de tu academia y la cantidad aproximada de profesores. Conversaremos sobre los recursos que necesita tu equipo.' : 'Send us your name, your school’s name and the approximate number of teachers. We will discuss the resources your team needs.'}</p><a className="academy-primary" href={contactEmail ? `mailto:${encodeURIComponent(contactEmail)}?subject=${encodeURIComponent('Demo institucional SpanishCue')}` : '/contact'}>{es ? 'Consultar por una demo' : 'Ask about a demo'} <span aria-hidden="true">↗</span></a><small>{es ? 'Sin compromiso. No activa ninguna suscripción.' : 'No commitment. This does not start a subscription.'}</small></div>}
      </div></section>
      <section className="academy-section academy-wrap academy-faq" aria-labelledby="academy-faq-title"><div className="academy-section-heading"><p className="academy-eyebrow">{es ? 'ANTES DE EMPEZAR' : 'BEFORE YOU START'}</p><h2 id="academy-faq-title">{es ? 'Preguntas de academias.' : 'Questions from schools.'}</h2></div><div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></section>
      <div className="academy-teacher-link academy-wrap"><span>{es ? '¿Enseñas por tu cuenta?' : 'Teaching independently?'}</span><Link href="/para-profesores">{es ? 'Descubre SpanishCue para profesores' : 'Discover SpanishCue for teachers'} →</Link></div>
    </main>
    <SpanishCueFooter />
    <WhatsAppFloat es={es} />
  </div>;
}
