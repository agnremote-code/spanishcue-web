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
