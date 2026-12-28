# Lecciones aprendidas: clases 3D semanales

Newest first. Each week: what the critic caught, what to do from the start
next time, and ideas left for later. Keep it short; promote stable lessons
into PLAYBOOK.md.

## Semana 9 · 2026-12-28 · Primer día de rebajas (618)

- **Números contra el cartel**: el cartel decía «hasta -50 %» y el televisor y el abrigo bajaban 60 y 70 %. Hacer la cuenta de cada precio contra los hechos de la historia antes de grabar audio.
- **Fechas internas**: «desde septiembre» chocaba con «hace seis meses» y con una hora anterior a la entrada del personal; tabla de hechos con fechas y horas, y grep de cada una.
- **Escena y texto**: el personaje que «no sale del probador» estaba de pie afuera; la puesta en 3D tiene que decir lo mismo que el diálogo.
- **Escucha abierta ≠ charla**: preguntas abiertas de la escucha copiadas palabra por palabra de la charla del mismo nivel.
- **ID**: la clásica diaria tomó el 616 mientras se creaba; renumerado a 618 al unir con main.

## Semana 8 · 2026-12-21 · Sábado en el mercado (612)

- **Lógica de las premisas**: un reloj adelantado que se pone en hora hace que la gente se sienta temprano, no tarde. El crítico lo cazó; se dio vuelta a «siete minutos atrasado». Revisar causa y efecto de la premisa antes de escribir los siete niveles.
- **C1 no es B2 reescrito**: 21 preguntas casi copiadas entre niveles; escribir C1 desde cero.
- **Sí/no desde B1**: los C2 «tesis» salían como «¿Merece…?», «¿Está condenado…?»; abrirlas con qué/cómo/hasta qué punto.
- **ID**: la clásica diaria tomó el 611 el mismo día; mirar el catálogo de main justo antes del PR.
- **Límite de uso**: dos creadores se cortaron; commitear y pushear cada nivel apenas está.

## Semana 7 · 2026-12-14 · La Noche de los Museos (606)

- **Infancia sin género**: «de niño», «de pequeña» en preguntas al alumno le dan género; usar «en tu infancia». Ahora lo frena el guard del check de la clase (`CHILD_YOU`).
- **A0 con hechos pasados**: una bisabuela muerta «es cocinera», «¡la borro!» por algo ya hecho: el pasado va con fórmula fija y glosa («Era cocinera», «¡La borré yo!»).
- **Escucha sin saber general**: nada que se conteste sin oír el audio (los tres cuernos del triceratops).
- **`public/llms-full.txt` viejo**: es generado e ignorado; si quedó de un build anterior hace fallar neutral-spanish local. Borrarlo antes de `npm test`.
- **Portada**: ChatGPT en Chrome de Ale; si `device_stage_files` corta por tiempo, convertir a webp 1600×900 en `device_bash` y traerlo en trozos base64.

## Semana 6 · 2026-12-07 · Refugio de montaña (293)

Una sola clase por semana, una ronda de crítica (Ale, 2026-12-01). El crítico cazó: estrellas mientras nevaba (falta un check de clima contra la hora de cada círculo), pasado en presente en A0/A1 otra vez («Aníbal odia el frío» de un muerto), llamadas por teléfono sin cobertura (solo radio) y un C2 que era C1 con sinónimos. Ideas para checks: clima vs. `snowing()`, muertos o ausentes en presente en A0/A1, acciones de teléfono solo donde hay señal. Portada provisional otra vez.

## Semana 5 · 2026-11-30 · Tinta Brava (286) y La vendimia (287)

- **El chequeo de longitud solo ponía piso**: con «la más corta ≥ 25 %» los
  creadores optimizaron hacia el otro lado y la respuesta correcta era la
  más corta en el 57–65 % de A0 (distractores inflados al lado de una clave
  pelada). Otra pista igual de fuerte: en A0–B1 la opción con coma nunca era
  la correcta. Ahora hay techo (más corta ≤ 40 %, `SHORTEST_KEYS`) y la
  opción con coma tiene que ser la clave el 25–45 % de las veces.
  Distractores con la misma forma que la clave.
- **Regalar la respuesta con una palabra**: comparar la opción entera con el
  título no alcanza («El pato con botas» → «Un pato pequeño…»). El check mira
  cada palabra de contenido de 4+ letras que solo tiene la clave contra
  título, contexto y pregunta. Pendiente: que también empareje plurales
  («Nombres en la piel» / «nombre»).
- **Presente forzado en A0/A1 otra vez** («Nos conocemos aquí», «una empresa
  compra mi viña en 1951»). Fórmulas fijas de pasado glosadas en A1.
  El guard neutro marca «perdí» como voseo: falso positivo a corregir.
- **Reloj en el texto**: «Son las once y media» con el HUD en 08:15. Check
  `clockProblems()`: toda hora dicha en escena o escucha a ≤ 15 min de su
  círculo (Tinta Brava usa 5 min).
- **Tabla de hechos sin lógica interna**: la apuesta de fútbol de Tinta Brava
  cambiaba de equipo según el nivel, y la propia tabla era imposible. Al
  escribir la tabla, leerla como historia antes de repartirla en niveles.
- **C1 de ensayo**: unas 20 preguntas por clase sin «tú» («¿Qué se pierde
  cuando una empresa familiar…?»). La regla A (personal) vale también en C1.
- **Merge de la segunda clase**: git colapsa en silencio los contadores que
  las dos ramas subieron igual (level-cleanup, rendered-html). Comparar a
  mano qué cambió cada rama y sumar los dos; encadenar los reverts de
  catalog-additions (la última clase revierte primero). Además, las
  preguntas de la segunda clase pueden chocar con la primera en el auditor
  (1087 > 1085): reescribirlas en la segunda.
- **Portadas**: Canva sin crédito y la Mac apagada: las dos clases salieron
  con portada provisional y la ilustración va en un PR aparte.

## Semana 4 · 2026-11-23 · Lluvia de estrellas (263) y Objetos perdidos (264)

- **Los chequeos de la semana 3 funcionaron**: ninguna clase volvió a meter
  los niveles en el bundle ni claves adivinables por longitud. Pero el guard
  de género tiene que crecer con cada clase: se escaparon «el nuevo» /
  «empleado» (perdidos), «como si fueras su abogado», «Bienvenida a…» y
  formas de vosotros (estrellas). Ahora los checks de las dos clases las
  cazan; copiarlos (`NEWBIE`, `ROLE_YOU`, `VOSOTROS`).
- **C2 = C1 otra vez**, aunque las preguntas pasaban: el Jaccard tiene que
  medir también el texto de escena, opciones y finales (< 0,3 por escena).
  Al reescribir C2, regenerar la lista `words:` desde el texto nuevo: hay
  un check que exige que cada palabra del glosario esté en su escena.
- **Escuchas que se responden sin escuchar**: la respuesta estaba en el
  título o el contexto (22 de 72 en A0). Check nuevo: la opción correcta no
  puede aparecer en `title`/`context`.
- **Reloj = escena**: si el HUD avanza por círculos, el orden de los
  círculos tiene que seguir la hora de cada escena (el apagón de las 23:00
  aparecía a las 02:40). Mejor: cada círculo con su hora en story.mjs.
- **Fantasmas en geometrías raras**: la persona en la hamaca (TubeGeometry
  cerrada) pasaba el check porque solo miraba Box y Cylinder. Ahora también
  Tube y Dodecahedron; nada de tubos cerrados para telas.
- **Catálogo**: «cielo» metió la clase en «vida y muerte» (5 páginas nuevas)
  y «lluvia» en tiempo atmosférico (`exclude:[263]`). Releer contra
  `temas.ts` antes del primer push.
- **HUD a 390**: con el minimapa a 236 px tapaba «Nivel»; el badge de escucha
  tapaba el selector de modo. Medir las cajas en los dos modos.
- **Límite semanal de la API**: los dos creadores se cortaron a mitad de
  trabajo y retomaron con SendMessage al reset sin perder nada.

## Semana 3 · 2026-11-16 · La casa (260) y Último crucero (261)

- **Las dos clases repitieron los mismos cuatro errores**, así que desde la
  semana 4 son chequeos en el `check-<slug>` de cada clase, no tareas del
  crítico:
  1. Alumno con género («de las nuestras», «nominada», «juntas», «solo o
     sola»): guard de regex sobre todo texto dirigido al alumno (escenas,
     invitados y escucha). Ojo: la escucha también le habla al alumno.
  2. HUD a 390 px: subtítulos/bitácora y minimapa tapaban «Usar», el joystick,
     el selector de modo y el volumen. El creador entrega una captura a
     390×844 sin solapes; minimapa debajo del HUD (top ≥ 236 px) y prompt
     encima de los botones.
  3. Claves de escucha adivinables por longitud: la correcta es la opción de
     longitud media ≤ 40 % de las veces, la más corta ≥ 25 %, y ninguna
     opción mide menos del 45 % de la clave (`LENGTH_KEYS`).
  4. Niveles en el bundle: `import()` solo no alcanza; `LOADERS =
     import.meta.env?.SSR ? {} : {…}` como `app/escucha-3d/loaders.ts`.
- **C2 con voz propia desde el borrador**: en las dos, C2 salió como C1 con
  sinónimos. Funcionó darle otro narrador (en el crucero narra el barco) y
  otros tipos de tarea (defender una tesis, cambiar de registro,
  contrafáctico, anécdota). Regla: Jaccard C1/C2 de las preguntas < 0,3.
  Pendiente: el texto de escena del crucero aún comparte vocabulario (0,47).
- **Una tabla de hechos** en `story.mjs` (años, páginas, edades) y todo texto
  y escucha alineados a ella: las dos clases tenían fechas y números
  contradictorios entre escenas y escucha.
- **A0/A1 en pasado**: el crucero volvió a forzar el presente sobre hechos
  pasados (ya estaba en esta lista). Revisarlo antes de entregar.
- **Personas sentadas**: tumbonas y pianos. Asientos con la raíz hacia el
  borde delantero; cuerpos de muebles sin el volumen del teclado/mostrador.
- **Realista desde el inicio** (`app/mundo-real`): personas y materiales
  reales en computadoras, livianas en teléfonos, `?real=0` las apaga. Worker
  modules tras las dos clases: 24,2 MiB de 27.
- **CI**: dos veces una petición al Worker de prueba (`wrangler dev`) quedó
  colgada 300 s en tests ajenos a la clase (`clasicas-routes`,
  `jugar-pass-worker`), y pasó al relanzar; localmente 3/3 en verde.

## 2026-11-11 · El mundo en blanco (259)

- **Arte propio en vez de muñecos**: seres de origami hechos a mano con
  triángulos (`seres3d.ts`) y un shader de tinta (`papel3d.ts`,
  `onBeforeCompile` de Lambert) que tiñe el mundo por zonas. El progreso es
  el color del mundo, no un marcador.
- **La tarjeta se aparta al premiar**: al «Devolver la tinta» se cierra la
  tarjeta para que la inundación de color se vea.
- **Catálogo y /material-ele**: una palabra suelta del texto del catálogo
  («número») clasificó la clase en un tema de vocabulario y creó una página
  de nivel nueva; `npm run test:seo` lo detecta. Releer el texto contra los
  `match` de `app/material-ele/temas.ts`.
- **Bundle**: con esta clase, Total Upload = 29,78 MiB (presupuesto 30).
  Antes de la próxima clase hay que mover contenido a assets/blobs.
- **Video de hover**: con `?qa3d=1`, animar `look()` e `ink()` cuadro a
  cuadro y montar a 12 fps con `minterpolate` a 24.

## Semana 1 · 2026-11-04 · El tren de las 23:40 (256) y La boda (257)

Lo que cazó el crítico (hacerlo bien desde el principio la próxima vez):
- **Clave de escuchas predecible**: respuestas en orden fijo (0-1-2-0) y la
  correcta casi siempre la más larga. Ahora `STRICT_KEYS` en
  scripts/check-escucha-3d.mjs lo hace fallar (letra >40 %, >3 ítems con el
  mismo patrón, correcta = más larga >40 %, C1/C2 con <2 preguntas `infer`).
  Sumar cada clase nueva a `STRICT_KEYS`. Consorcio y anteriores siguen mal.
- **C1/C2 de escucha = inferencia**: intención, ironía, registro; nunca copiar
  la frase del guion como respuesta, distractores plausibles.
- **Preguntas repetidas**: 54–64 por clase repetían otras clases. Hay dos
  filtros: el exacto del checker de la clase y el difuso (≥0,6) de
  tests/clasicas-conversacion.test.mjs, que mira TODO el sitio. Correr ese
  test antes de reportar.
- **A0 solo en presente rompe el español** («¿Dónde estás toda la noche?»).
  Usar fórmulas fijas en vez de forzar el presente. «Es la una», no «Son».
- **Salto vs. techo**: en interiores con techo <3 m, limitar el salto
  (`jumpSpeedFor(floor, standingOn)` del tren) y no saltar desde >0,45 m.
- **Ambiente según lugar y progreso**: anuncios/charlas con `where` y `after`
  (el tren anunciaba a Olga desaparecida antes de que desapareciera).
- **Alumno sin género**: nada de «amigo», «hermano», «dejarlo».
- **Una tabla de horas y datos** en story.mjs (horas, cabinas, edades) y que
  los niveles no se contradigan.
- **rendered-html**: una clase de conversación suma a «clases totales» pero
  NO a «resultados» (la home abre en Gramática).
- **Bundle**: tras main ~28,3 MiB (Total Upload) cada clase suma ~0,4 MB.
  Margen chico: la próxima semana cargar los niveles con `import()`.
- **Canva sin créditos**: portada SVG ilustrada con mascotas del repo; el
  crítico revisa que diga el tema (novios/anillos, reloj a las 23:40).

## Antes de la semana 1 (heredado de Vuelo cancelado y El consorcio)

- Per-vertex ghost check in the browser: tag person roots with
  `userData.person`, test every person vertex against world Box/closed
  Cylinder meshes, with people animated (scene opened). Stub `batchStatic`
  so merged furniture is still testable. The 2D test misses height: feet in
  raised slabs, bodies in blankets, legs in chair blocks.
- Seated NPCs: root at least depth/2 in front of the seat centre; use pants,
  not dresses (they clip seats).
- QA harness: esbuild bundle of a local entry (alias next/dynamic to a
  React.lazy stub), python http.server, Playwright swiftshader; `?qa3d=1`
  exposes `window.__xx3d` {place, where, look, scene} to teleport the camera.
- Preview video: Playwright clock.install + runFor(1000/24) per frame →
  ffmpeg; keep the dolly outside scene circles (a circle opens the card).
- `tests/grammar-classroom-routes` DELETE /api/live-class can 503 under load
  (known flake).
