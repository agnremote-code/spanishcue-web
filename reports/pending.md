# Pendientes del plan SEO non-stop (desde 2026-12-08)

Cada bloqueo dice qué hace falta y quién. «Ale» = necesita sus manos (login, mail, captcha, pago).

| # | Tarea | Bloqueo | Qué hace falta | Quién |
|---|-------|---------|----------------|-------|
| 1 | Wikidata: ítem SpanishCue | Notabilidad. Wikidata pide fuentes serias y públicas; una búsqueda web del 2026-12-08 no encontró ninguna mención independiente de SpanishCue (solo sitio propio y perfiles propios). Un ítem de marca sin fuentes suele borrarse por promocional. Además no hay cuenta de Wikidata. | Primero, 1 o 2 menciones independientes (artículo, reseña en blog ELE, directorio editorial). Con eso: cuenta en wikidata.org (Ale, con su mail) y Claude carga el ítem con referencias reales. No se inventan referencias. | Ale (cuenta) + esperar menciones |
| 2 | AlternativeTo | Pide cuenta y moderación humana. | Ale crea cuenta (Google) en alternativeto.net; Claude completa la ficha con el kit de `reports/directorios-kit.md`. | Ale |
| 3 | Product Hunt | Pide cuenta con historial y lanzamiento programado; los lanzamientos de cuentas nuevas sin actividad rinden poco. | Ale crea cuenta en producthunt.com; Claude prepara el lanzamiento (textos e imágenes en el kit). | Ale |
| 4 | Crunchbase (free) | Pide cuenta verificada por mail y revisión de la ficha de organización. | Ale crea cuenta y verifica el mail; Claude carga la ficha. | Ale |
| 5 | Slashdot / SourceForge (software directory) | Alta de vendor con formulario, cuenta y verificación por mail. | Ale crea cuenta en sourceforge.net (Slashdot usa el mismo directorio); Claude carga la ficha. | Ale |
| 6 | StackShare | Es un directorio de herramientas para desarrolladores (stacks técnicos), no de software educativo. No encaja con el público de SpanishCue. | Nada: descartado salvo que Ale insista. | — |
| 7 | Altas en directorios coordinadas | El hilo de alta autoridad tiene planeados directorios la semana del 10/12. | Coordinar para no duplicar altas. | Claude |
| 8 | ~~Publicar spanishonlineclass.com~~ HECHO 2026-12-08 | Publicado desde la Mac de Ale con wrangler versions upload/deploy: staging 045233b3, prod 245624c9 (main 6336cd2b). MAILER y MAIL_TO intactos. Verificado: 373 clases y enlaces a /descargas, /infografias y /practicar-conjugacion. Rollback: `wrangler rollback ea10f928-1114-4149-a4fa-01c2695e3920 --name spanishonlineclass`. Puede haber un `dist-worker.js` en Descargas de Ale (se puede borrar). | Próximos deploys: mismo camino (Remote Control) o token de Cloudflare como secreto de GitHub. | — |
| 9 | spanishonlineclass-web: rama `claude/project-thread-n7ow93` con PRs 6–8 sin mergear a main (servicio, intensivo, TDAH) | No se sabe qué hilo la lleva; el coordinador no la tiene identificada. No se toca. | Decidir si se mergea a main antes del próximo deploy. Rama de transferencia `claude/worker-bundle-transfer` en ese repo: se puede borrar (no se pudo desde acá). | Coordinador / Ale |

## Candidatas a noindex y reciclaje (páginas nuevas del plan, posición > 50 tras 14 días)

| Fecha de control | Página | Publicada | Dato | Estado |
|---|---|---|---|---|
| 2026-12-11 | Todas las de reports/2026-12-08.md (/infografias/*, /descargas/*, /embed/preguntas, /material-ele/preguntas-para-tu-web, 2 comparativas, 12 guías long tail de PR #751) | 8–9/12 | Solo 2 o 3 días publicadas | Ninguna cumple 14 días. Primer control: viernes 25/12 (datos hasta ~23/12). Adelanto 3–9/12: /descargas/material-ele-de-navidad 28 clics · 110 impr. · pos. 6,8 (lejos de noindex) |

## Bloqueos de la tarea de los viernes (2026-12-11)

| # | Tarea | Bloqueo | Qué hace falta | Quién |
|---|-------|---------|----------------|-------|
| 10 | GEO con búsqueda web | La herramienta de búsqueda de Claude no tiene spanishcue.com indexado: 0 de 6 preguntas. No refleja Google (donde salimos 1.º en 2 de ellas) ni ChatGPT | Nada urgente. La medición que cuenta para ventas es la de ChatGPT (17/12, fórmula 60 d) | — |
| 11 | Estado en vivo de /infografias, /descargas, /embed/preguntas y comparativas | spanishcue.com devuelve 403 desde el contenedor; solo se leyó GSC | Verificación desde Chrome cuando esté encendido | Claude |
| 12 | Títulos v2 y fórmula 60 d se pisan | La fórmula (10/12) tiene pruebas de títulos abiertas (lectura 16/12 y 30/12). Esta tarea solo toca URLs fuera de esas pruebas | Si se quiere un solo dueño de títulos, editar el prompt de esta tarea en claude.ai | Ale (opcional) |
