# PageSpeed (nivel 9) · 2026-12-08

Medido con PageSpeed Insights (móvil, laboratorio) desde el navegador, una página por vez. La API pública sin clave había agotado la cuota diaria, así que se usó la web de PSI. Se midieron 5 páginas en lugar de 10 para no gastar de más: las otras comparten la misma plantilla.

| Página | Perf | LCP | TBT | CLS |
|---|---|---|---|---|
| / | 88 | 3,1 s | 100 ms | 0 |
| /material-ele | 96 | 2,3 s | 20 ms | 0 |
| /conjugacion | 95 | 2,4 s | 30 ms | 0 |
| /practicar-conjugacion | 97 | 2,1 s | 0 ms | 0 |
| /material-ele/guia/como-ensenar-indefinido-e-imperfecto | 90 | 3,3 s | 20 ms | 0 |

Datos reales de Chrome (CrUX, home, 28 días): LCP 2,9 s, INP 124 ms, CLS 0, TTFB 1,6 s. Core Web Vitals «Failed» por LCP.

## Arreglos aplicados (PR nivel 9)
1. Home: los 3 videos de «Así funciona» ya no se descargan al abrir la página (preload none, play al entrar en pantalla). Eran unos 0,9 MB (sólo como-funciona.mp4 pesaba 756 KiB).
2. Mascotas de las rutas y de Autoestudio: versiones chicas (de 55-60 KiB a 10-14 KiB cada una), con width/height.
3. Logo del encabezado: webp de 96 px (5,7 KiB) en lugar del PNG de 256 px (50 KiB). El PNG queda para schema y prensa.
4. Cara de Bauti: 80 px (3,8 KiB) en lugar de 160 px.
5. Guías de Material ELE: el poster del video (que es el LCP) se precarga con fetchpriority high desde el head.

## Pendiente (no tocado, riesgo mayor)
- CSS que bloquea el render (~1,3 s estimado en todas las páginas, 100+ KiB de CSS sin usar): globals.css es único para todo el sitio. Partirlo pide una revisión visual página por página.
- Caché de imágenes públicas a 1 día: subirla a 7-30 días mejora la nota, pero cualquier imagen reemplazada con la misma URL tardaría en verse. Se deja así hasta que haya nombres con hash.
- TTFB real de 1,6 s: viene del Worker (SSR). Las páginas cacheables ya van por caché de borde; revisar el porcentaje de HIT.
