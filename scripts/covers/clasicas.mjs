// The covers of the classic (not 3D) conversation lessons, set like animated
// film key art: a painted scene (scripts/covers/art/<art>.webp, made with
// ChatGPT image generation since 2026-12-08; recipe in docs/clases-3d/PLAYBOOK.md)
// under a film-poster title. The levels of a family
// share one scene and differ in the level badge.
//   node scripts/covers/render.mjs clasicas [slug]
// app/conversation-classic-covers.ts maps the lesson ids to these files.

const c = (slug, ids, title, kicker, art, focus = 'center') => ({ slug, ids, title, kicker, art, focus });

export const CLASSICS = [
  c('la-ciudad-no-duerme', [221], 'La ciudad no duerme', 'Modo Play', 'la-ciudad-no-duerme'),
  c('entrenador-personal', [216], 'Entrenador personal', 'Conversación', 'entrenador-personal'),
  c('vida-despues-de-los-30', [215], 'La vida después de los 30', 'Exploración visual', 'vida-despues-de-los-30'),
  c('de-eso-si-hablo', [205], 'De eso sí hablo', 'Tableros', 'de-eso-si-hablo'),
  c('no-es-tan-simple', [206], 'No es tan simple', 'Tableros', 'no-es-tan-simple'),
  c('red-flag-o-no-a1', [], 'Red Flag o No', 'A1', 'red-flag'),
  c('red-flag-o-no-a2', [207], 'Red Flag o No', 'A2', 'red-flag'),
  c('red-flag-o-no-b1', [208], 'Red Flag o No', 'B1', 'red-flag'),
  c('red-flag-o-no-b2', [209], 'Red Flag o No', 'B2', 'red-flag'),
  c('red-flag-o-no-c1', [], 'Red Flag o No', 'C1', 'red-flag'),
  c('red-flag-o-no-c2', [], 'Red Flag o No', 'C2', 'red-flag'),
  c('ciudad-en-juego', [139], 'Ciudad en juego', 'Modo Play', 'ciudad-en-juego'),
  c('y-ahora-que', [138], '¿Y ahora qué?', 'Modo Play', 'y-ahora-que'),
  c('uno-o-el-otro', [137], 'Uno o el otro', 'Modo Play', 'uno-o-el-otro'),
  c('camara-de-presion', [136], 'La Cámara de Presión', 'Conversación', 'camara-de-presion'),
  c('ministerio-de-las-versiones', [129], 'El Ministerio de las Versiones', 'Conversación', 'ministerio-de-las-versiones'),
  c('agencia-de-vidas-paralelas', [128], 'La Agencia de Vidas Paralelas', 'Conversación', 'agencia-de-vidas-paralelas'),
  c('protocolo-aurora', [127], 'El Protocolo Aurora', 'Conversación', 'protocolo-aurora'),
  c('noche-de-las-siete-llamadas', [126], 'La Noche de las Siete Llamadas', 'Conversación', 'noche-de-las-siete-llamadas'),
  c('mesa-de-las-tres-ofertas', [125], 'La Mesa de las Tres Ofertas', 'Conversación', 'mesa-de-las-tres-ofertas'),
  c('mensajes-fuera-de-contexto', [124], 'Mensajes fuera de contexto', 'Conversación', 'mensajes-fuera-de-contexto'),
  c('en-vivo-en-diez-minutos', [123], 'En Vivo en Diez Minutos', 'Conversación', 'en-vivo-en-diez-minutos'),
  c('teatro-de-las-coartadas', [122], 'El Teatro de las Coartadas', 'Conversación', 'teatro-de-las-coartadas'),
  c('cine-de-las-tres-funciones', [121], 'El Cine de las Tres Funciones', 'Conversación', 'cine-de-las-tres-funciones'),
  c('invitaciones-cruzadas', [120], 'La Noche de las Invitaciones Cruzadas', 'Conversación', 'invitaciones-cruzadas'),
  c('la-isla-vota', [109], 'La isla vota', 'Conversación', 'la-isla-vota'),
  c('maquina-que-elimina-cosas-a1', [], 'La máquina que elimina cosas del mundo', 'A1', 'maquina'),
  c('maquina-que-elimina-cosas-a2', [103], 'La máquina que elimina cosas del mundo', 'A2', 'maquina'),
  c('maquina-que-elimina-cosas-b1', [101], 'La máquina que elimina cosas del mundo', 'B1', 'maquina'),
  c('maquina-que-elimina-cosas-b2', [], 'La máquina que elimina cosas del mundo', 'B2', 'maquina'),
  c('maquina-que-elimina-cosas-c1', [], 'La máquina que elimina cosas del mundo', 'C1', 'maquina'),
  c('maquina-que-elimina-cosas-c2', [], 'La máquina que elimina cosas del mundo', 'C2', 'maquina'),
  c('vida-con-una-regla-absurda-a1', [], 'Tu vida con una regla absurda', 'A1', 'regla'),
  c('vida-con-una-regla-absurda-a2', [104], 'Tu vida con una regla absurda', 'A2', 'regla'),
  c('vida-con-una-regla-absurda-b1', [102], 'Tu vida con una regla absurda', 'B1', 'regla'),
  c('vida-con-una-regla-absurda-b2', [], 'Tu vida con una regla absurda', 'B2', 'regla'),
  c('vida-con-una-regla-absurda-c1', [], 'Tu vida con una regla absurda', 'C1', 'regla'),
  c('vida-con-una-regla-absurda-c2', [], 'Tu vida con una regla absurda', 'C2', 'regla'),
  c('monasterio-de-las-ideas', [34], 'El Monasterio de las Ideas', 'Conversación', 'monasterio-de-las-ideas'),
  c('ciudad-del-futuro', [22], 'La Ciudad del Futuro', 'Conversación', 'ciudad-del-futuro'),
  c('reino-de-las-preguntas-prohibidas', [20, 21], 'El Reino de las Preguntas Prohibidas', 'Conversación', 'reino-de-las-preguntas-prohibidas'),
  c('ruleta-de-tu-vida', [17], 'La Ruleta de Tu Vida', 'Conversación', 'ruleta-de-tu-vida'),
  c('lets-talk-a1', [15], 'Let’s Talk', 'A1', 'lets-talk'),
  c('lets-talk-a2', [14], 'Let’s Talk', 'A2', 'lets-talk'),
  c('lets-talk-b1', [13], 'Let’s Talk', 'B1', 'lets-talk'),
  c('lets-talk-b2', [], 'Let’s Talk', 'B2', 'lets-talk'),
  c('lets-talk-c1', [], 'Let’s Talk', 'C1', 'lets-talk'),
  c('lets-talk-c2', [], 'Let’s Talk', 'C2', 'lets-talk'),
  c('preguntas-que-dan-ganas-de-hablar', [11], 'Preguntas que dan ganas de hablar', 'Conversación', 'preguntas-que-dan-ganas-de-hablar'),
  c('museo-de-las-decisiones', [203], 'El museo de las decisiones', 'Conversación', 'museo-de-las-decisiones'),
  // 2026-11-02: the ten classic question banks (ids 246–255). Their catalog
  // entries point at these files directly, so ids stay empty here.
  c('speed-dating-de-personajes', [], 'Speed dating de personajes', 'Conversación', 'speed-dating-de-personajes'),
  c('el-restaurante-imposible', [], 'El restaurante imposible', 'Conversación', 'el-restaurante-imposible'),
  c('el-dia-que-todo-salio-mal', [], 'El día que todo salió mal', 'Conversación', 'el-dia-que-todo-salio-mal'),
  c('tradiciones-que-nadie-entiende', [], 'Tradiciones que nadie entiende', 'Conversación', 'tradiciones-que-nadie-entiende'),
  c('mi-yo-de-2035', [], 'Mi yo de 2035', 'Conversación', 'mi-yo-de-2035'),
  c('el-consultorio-sentimental', [], 'El consultorio sentimental de la radio', 'Conversación', 'el-consultorio-sentimental'),
  c('resenas-de-una-estrella', [], 'Reseñas de una estrella', 'Conversación', 'resenas-de-una-estrella'),
  c('el-billete-ganador', [], 'El billete ganador', 'Conversación', 'el-billete-ganador'),
  c('un-dia-sin-pantallas', [], 'Un día sin pantallas', 'Conversación', 'un-dia-sin-pantallas'),
  c('el-tribunal-de-las-cosas-pequenas', [], 'El tribunal de las cosas pequeñas', 'Conversación', 'el-tribunal-de-las-cosas-pequenas'),
  // 2026-12-03: weekly new classics (ids 290–291).
  c('mi-mascota-manda', [], 'Lo que de verdad importa', 'Conversación', 'clasicas-ruta'),
  c('dormir-es-un-lujo', [], 'Dormir es un lujo', 'Conversación', 'dormir-es-un-lujo'),
  // 2026-12-08: daily new classics.
  c('vivir-en-la-ciudad', [], 'Vivir en la ciudad', 'Conversación', 'vivir-en-la-ciudad'),
  c('si-pudiera-volver-atras', [], 'Si pudiera volver atrás', 'Conversación', 'si-pudiera-volver-atras'),
  c('cambiar-de-vida', [], 'Cambiar de vida', 'Conversación', 'cambiar-de-vida'),
  c('lo-que-el-dinero-no-compra', [], 'Lo que el dinero no compra', 'Conversación', 'lo-que-el-dinero-no-compra'),
  c('lo-que-nadie-te-ensena', [], 'Lo que nadie te enseña', 'Conversación', 'lo-que-nadie-te-ensena'),
  c('nadie-es-perfecto', [], 'Nadie es perfecto', 'Conversación', 'nadie-es-perfecto'),
  c('lo-que-nos-da-miedo', [], 'Lo que nos da miedo', 'Conversación', 'lo-que-nos-da-miedo'),
  c('cuestion-de-suerte', [], 'Cuestión de suerte', 'Conversación', 'cuestion-de-suerte'),
  c('pequenos-placeres', [], 'Pequeños placeres', 'Conversación', 'pequenos-placeres'),
  c('con-el-tiempo', [], 'Con el tiempo', 'Conversación', 'con-el-tiempo'),
  c('altibajos', [], 'Altibajos', 'Conversación', 'altibajos'),
  c('gente-que-deja-huella', [], 'Gente que deja huella', 'Conversación', 'gente-que-deja-huella'),
  c('volver-a-casa', [], 'Volver a casa', 'Conversación', 'volver-a-casa'),
  c('encrucijadas', [], 'Encrucijadas', 'Conversación', 'encrucijadas'),
  c('lo-que-guardamos', [], 'Lo que guardamos', 'Conversación', 'lo-que-guardamos'),
  c('un-ano-mas', [], 'Un año más', 'Conversación', 'un-ano-mas'),
  c('dar-en-el-blanco', [], 'Dar en el blanco', 'Conversación', 'dar-en-el-blanco'),
  // 2026-12-08: «Habla ya» series (id 294).
  c('habla-ya-presentarte', [], 'Habla ya: Presentarte', 'Español para hablar', 'habla-ya-presentarte'),
  c('habla-ya-restaurante', [], 'Habla ya: En el restaurante', 'Supervivencia', 'habla-ya-restaurante'),
  c('habla-ya-ciudad', [], 'Habla ya: Moverte por la ciudad', 'Supervivencia', 'habla-ya-ciudad'),
  // 2026-12-10: «Learn with Chunks» series (ids 298–300).
  // Ale 2026-12-10: chunks covers much prettier than, and different from, the
  // regular ones → own template scripts/covers/chunks.html (series logo, class
  // number, title as snapping tiles) and their own candy-block ChatGPT scenes.
  { ...c('chunks-a0-primeras-frases', [], 'Chunks A0: Primeras frases', 'Learn with Chunks', 'chunks-a0-primeras-frases'), template: 'chunks', num: 1, level: 'A0 · desde cero', tiles: ['Primeras', 'frases'] },
  { ...c('chunks-a0-para-pedir', [], 'Chunks A0: Para pedir', 'Learn with Chunks', 'chunks-a0-para-pedir'), template: 'chunks', num: 2, level: 'A0 · desde cero', tiles: ['Para', 'pedir'] },
  { ...c('chunks-a0-hablar-de-mi', [], 'Chunks A0: Hablar de mí', 'Learn with Chunks', 'chunks-a0-hablar-de-mi'), template: 'chunks', num: 3, level: 'A0 · desde cero', tiles: ['Hablar', 'de mí'] },
  { ...c('chunks-para-charlar', [], 'Chunks: Para charlar', 'Learn with Chunks', 'chunks-para-charlar'), template: 'chunks', num: 1, level: 'A1–A2', tiles: ['Para', 'charlar'] },
  { ...c('chunks-hablar-de-ti', [], 'Chunks: Para hablar de ti', 'Learn with Chunks', 'chunks-hablar-de-ti'), template: 'chunks', num: 2, level: 'A1–A2', tiles: ['Para hablar', 'de ti'] },
  { ...c('chunks-combinaciones-nativas', [], 'Chunks: Combinaciones nativas', 'Learn with Chunks', 'chunks-combinaciones-nativas'), template: 'chunks', num: 3, level: 'A2–B1', tiles: ['Combinaciones', 'nativas'] },
];
