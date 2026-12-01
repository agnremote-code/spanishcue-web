# Fichas gratis, tanda 1: títulos, metas y enlace a la clase (1/12/2026)

Pedido de Ale (1/12): 18 fichas de /material-ele/fichas-gratis con su título y su meta literales, el H1 sin tocar y un único enlace contextual al final hacia su clase PRO, con 3 variantes que rotan por nivel (A1 y B2 la 1, A2 y C1 la 2, B1 y C2 la 3). El enlace usa el `lessonPath` de la clase; sin sesión, la clase redirige sola a /acceso?returnTo=…, así que nunca da 404. El enlace no sale en el PDF.

Código: `FICHAS_TANDA1` en app/material-ele/fichas-gratis.ts y `ClassLink` en app/material-ele/fichas-gratis/[slug]/page.tsx, entre marcas `tanda1:start` y `tanda1:end` (el test de la sección gratis ignora solo ese bloque).

Cambio sobre el texto de Ale: la meta de imperativo decía «tú, vos y usted», pero la ficha solo trabaja tú; quedó «Imperativo de tú, afirmativo y negativo, con ejercicios y soluciones…».

Límites: todos los títulos quedan por debajo de 60 caracteres y todas las metas por debajo de 155, sin metas repetidas. Los textos de Ale quedan por debajo de sus propios mínimos (títulos de 33 a 48 caracteres, metas de 122 a 144); se dejaron literales.

## Línea base (GSC, Windsor)
Del 21 al 30/11 todas las páginas /fichas-* juntas sumaron unas 40 impresiones y 1 clic. El salto de impresiones del 26/11 vino del conjugador (/conjugacion: de 109 impresiones el 25/11 a 1.900–2.970 por día en más de 700 URLs, con 6 clics entre el 26 y el 29/11), no de las fichas. Los clics vienen de los temas de /material-ele (60 de 92 entre el 26 y el 29/11). Todo es búsqueda web; Discover tiene 0.

## Medición
7 días después del deploy: CTR, clics e impresiones de estas 18 URLs contra los 7 días anteriores. Con la línea base casi en cero, el dato que importa es si empiezan a sumar impresiones y clics, y cuántos clics salen hacia la clase.
