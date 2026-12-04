# Test de títulos del conjugador (lote 1, 1/12/2026)

**Problema.** Las páginas /conjugacion/<verbo> sacan impresiones en los puestos 8–16 y casi cero clics (GSC 28 días: CTR ≈0 %). Las consultas son dudas de ortografía («muevo o muebo», «priorice cómo se escribe», «aterricen cómo se escribe»), y el título genérico «Verbo X: conjugación en todos los tiempos» no muestra la forma buscada.

**Cambio.** Solo en los 20 verbos con más impresiones en los puestos 8–16 (`TITLE_TEST` en app/conjugacion/verbos.ts):
- Título con las formas clave: «Verbo mover: conjugación (muevo, moví, mueva) | SpanishCue».
- Si el verbo tiene duda de ortografía, la descripción empieza con la pregunta y la respuesta corta («¿Se escribe «muevo» o «muebo»? Se escribe «muevo», con v.»).

Lote: empezar, comenzar, priorizar, cotizar, sentir, participar, aterrizar, saltar, sugerir, mover, gemir, arreglar, organizar, crecer, confiar, armar, rezar, visualizar, amenazar, utilizar.

**Control.** El resto de los verbos conserva el título viejo. La pregunta de ortografía visible (PR #620) está en todos.

**Línea base (GSC, 28 días al 1/12):** esos 20 verbos suman ≈1.130 impresiones, puesto medio 8,8–15,7 y 0 clics.

**Medición (Ale, 2026-12-02).** Estas páginas estaban en noindex desde el 26/11 (lotes N2/N3 de app/seo-prune.ts); el lote en prueba volvió al índice el 2/12 (`TITLE_TEST_INDEXED_PATHS`), el resto de la familia sigue en noindex. Ventana: hasta el **30/12** (4 semanas). Juicio por **CTR por consulta** (no por clics absolutos), contra los 28 días previos. Prioridad: las 15 expresiones de subjuntivo sobre los 20 verbos. La fórmula de título que gane se aplica a los títulos de /material-ele.
