# Fórmula SEO/GEO 60 días · estado

Tarea diaria (Ale, 10/12/2026: «pegalo y ejecuta»), del 10/12/2026 al 9/2/2027. Leer este archivo ANTES de cada corrida.

- **Paso actual: ARRANQUE COMPLETO (10/12).** Pasos 1–6 y 8–13 hechos el 10/12 (PRs #783–#785, #788–#795); el **paso 7** (lectura de títulos) es el **16/12**. Desde ahora, modo diario: solo la primera corrida después de las 07:00 UTC trabaja, con 1 ejecución del backlog (orden en el log del paso 12) y el análisis de los experimentos vencidos.
- Log diario: `reports/formula-60d/AAAA-MM-DD.md`. Datos crudos de baseline: `/mnt/project-files/seo/formula-60d/baseline-20261210/`.

## Baseline congelada (día 1)
| Fuente | Ventana | Dato |
|---|---|---|
| GSC (Windsor) | 90 d pedidos (11/9–9/12; datos hasta 7/12) | 700 clics · 50.270 impresiones · 2.221 URLs con impresiones, 1.961 sin clics |
| GSC | 12/11–7/12 (26 d con datos) | 630 clics · 48.837 impr. · CTR 1,29 % |
| GSC | 1–7/12 vs 24–30/11 | 333 vs 175 clics · 28.894 vs 17.733 impr. |
| GA4 (p553569142) | 28 d 12/11–9/12 | 745 usuarios · 1.247 sesiones · purchase 0 · ingresos US$0 |
| /admin/embudo | histórico al 10/12 | teacher_lead 15 (11 en el período visible) · pro_subscription 1 (8/12) · day_pass_purchase 0 · conjugation_to_lesson 0 · widget_copy 0 |
| GEO ChatGPT (10/12, 20 consultas × 3, 2 de 3) | — | 10 de 20 presentes, las 10 con cita y enlace (30/60 pts). Compra 11 y 12: sí. Ausentes 2, 4, 5, 6, 9, 14, 17. Detalle reports/formula-60d/geo-baseline-20261210.md. Meta 13/20. Próxima: 17/12 |

## Embudo por etapas (GA4, 28 d, usuarios)
visita 745 → landing_view 104 → pricing_view 59 · paywall_view 43 · signup_start 50 → signup_complete 11 → checkout_start 1 → purchase 0 (GA4) / 1 verificada en el panel (venta del 3/12, registrada el 8/12).
**Etapa que más pierde: pricing/paywall → checkout_start** (59 usuarios ven precios, 1 inicia pago). Segunda: signup_start → signup_complete (50 → 11). Define la ejecución del día 3.

## Experimentos abiertos
| # | Cambio | URL | Inicio | Evaluación | Umbral | Baseline |
|---|---|---|---|---|---|---|
| E1 | Respuesta con precios arriba (+ancla #anual) | /pricing | 10/12 | 7/1 (28 d contenido) · CTA: ≥100 sesiones | +20 % impr. o +15 % clics; checkout_start desde /pricing | GSC 90 d: 12 impr., 0 clics, pos. 3,75 · GA4 pricing_view 92 eventos/59 usuarios (28 d) |
| E2 | Tabla de precios + CTA al anual | /spanishcue-pricing | 10/12 (página nueva, sale con este PR) | 7/1 | contenido 28 d | 0 (no existía en prod) |
| E3 | Respuesta con precios arriba + CTA al anual | /cuanto-cuesta-spanishcue | 10/12 (PR #785) | 7/1 | 28 d contenido; con 0 de baseline: aparecer en GSC + clics a /pricing | GSC 90 d: 0 impr. |
| E4 | Lead con conteo + tabla de precios + CTA al anual | /spanishcue-reviews | 10/12 (PR #785) | 7/1 | igual que E3 | GSC 90 d: 0 impr. |
| E5 | Tarjeta del pase US$1 con pago en un clic bajo los planes (solo ES) | /pricing | 10/12 (paso 3) | 7/1 o 20 inicios de checkout | checkout ≥20 inicios; CTA ≥100 sesiones | checkout_start desde precios: 1 usuario/28 d; day_pass_purchase 0 |
| E6 | Firma de Ale + Person con sameAs (Preply) + /equipo y /about orientados al profe | /equipo, /about, /material-ele/guia/* | 10/12 (PR #789) | 7/1 + GEO 17/12 | contenido 28 d; GEO | /equipo 3 impr./90 d, /about 0; GEO 10/20 |
| E7 | Respuesta corta + índice + línea profe | /spanish-conversation-questions | 10/12 (PR #790) | 7/1 | +20 % impr. o +15 % clics | 25 clics / 1.037 impr. (90 d) |
| E8 | Respuesta corta + nota para tutores | /guides/online-spanish-tutor-rates | 10/12 (PR #790) | 7/1 (el título se lee aparte el 16/12) | igual | 0 / 654 (90 d) |
| E9 | Página nueva de tarifas, lado del profe | /cuanto-cobrar-por-clase-de-espanol | 10/12 (PR #791) | 7/1 | aparecer en GSC + clics a /pricing | 0 |
| E10 | Respuesta con alternativas arriba | /alternativa-a-profedeele | 10/12 (PR #792) | GEO 17/12 y 7/1; contenido 7/1 | consulta GEO 2 presente | GEO 0/3; 2 clics / 13 impr. |
| E11 | EleBuyBand: botón principal al anual | /material-ele/* | 10/12 (PR #793) | ≥100 sesiones por variante | checkout_start del anual | pricing_view 59 / checkout_start 1 (28 d) |
| E12 | Piloto de limpieza: 50 fichas-gratis sin impresiones con canonical a su ficha y fuera del sitemap; 8 de control | /material-ele/fichas-gratis/* (lista en app/material-ele/piloto-limpieza.ts) | 10/12 (PR #795) | **31/12** (21 d) | destinos frente al control; pausa si los clics totales caen más de 10 % | /ficha/* 25 clics / 738 impr. (90 d) |
| E13 | Guía de Reyes → clase 3D de temporada (288, escena de Reyes) + FAQ | /material-ele/guia/actividades-de-reyes-magos-en-clase-de-espanol | 12/12 (preparado 11/12, push bloqueado hasta el 12/12) | 9/1 (28 d) | posición estable ±1,5 y clics a la clase 288; comparar CTR y posición, no volumen (estacional) | GSC 28 d: 22 clics / 89 impr. / pos. 4,2 |
| E14 | Página nueva de respuesta GEO (consulta 17/17c) | /material-ele-para-adultos-y-empresas | 12/12 | GEO 17/12 y 9/1 (28 d) | consulta 17 o 17c presente en 2 de 3 corridas; aparecer en GSC | GEO 10/12: 17 y 17c ausentes; GSC 0 (no existía) |
| G1 (GEO nocturno) | Respuesta arriba nombra los audios gratis (4 por nivel, sin registro, con preguntas, respuestas y transcripción) + 3 enlaces A1/A2/B1 y FAQ en llms.txt | /material-ele/formatos/comprension-auditiva/a1, a2, b1 · /llms.txt | 13/12 | GEO 17/12 y 9/1 | consulta 14 o 14c presente en 2 de 3 corridas | GEO 10/12: 14 y 14c ausentes; la respuesta hablaba solo de las clases |
| E15 | Bloque «Para llevarlo a la clase en vivo»: guía de Navidad + clases 3D 288 y 289 + guía de Reyes | /descargas/material-ele-de-navidad | 13/12 | 10/1 (28 d, estacional) | guía de Navidad aparece en GSC; clics a la clase 288; posición de la descarga estable ±1,5 | GSC 15/11–12/12: 82 clics / 329 impr. / pos. 5,96; guía de Navidad 0 impr. |
| E16 | Enlace desde la página de tema de futuro a la guía de propósitos de año nuevo | /material-ele/futuro → /material-ele/guia/propositos-de-ano-nuevo-actividades-ele | 14/12 | 11/1 (28 d, estacional) | guía +15 % clics o +20 % impr. con posición ±1,5; futuro no cae más de 1,5 posiciones | 28 d: futuro 31 / 643 / pos. 8,16 · guía 11 / 121 / pos. 5,61 |
| E17 | Sección con las 5 clásicas de conversación más nuevas | /material-ele/guia/actividades-de-conversacion-en-espanol-para-adultos | 15/12 | 12/1 (28 d) | guía +20 % impr. o +15 % clics con posición ±1,5; las 5 clásicas aparecen en GSC | 28 d: 19 clics / 213 impr. / pos. 10,0 |
| G2 (GEO nocturno) | Respuesta corta en el primer párrafo (antes: «La pregunta útil no es…»): clases completas para compartir pantalla como SpanishCue, cuenta gratis con 3 clases y precio PRO desde site-facts; papel → fichas, DELE → autocorregibles. Misma respuesta con precio en llms.txt | /mejor-material-para-profesores-de-ele · /llms.txt | 15/12 | GEO 22/12 y 12/1 | consulta 4 o 4c presente en 2 de 3 corridas | GEO 10/12: 4 (antes #8) y 4c ausentes |

## Fechas fijas
- 16/12: lectura del test de títulos (día 7). No tocar títulos en prueba antes.
- 30/12: veredicto del conjugador (regla del 70 % de las 35 URLs).
- 31/12: lectura del piloto de limpieza E12 (21 días).
- GEO completa cada 7 días desde el paso 2 (10/12): próxima 17/12 con las 20 formales de /mnt/project-files/ia-busqueda/baseline-20q/consultas-formales.md + las 20 cortas de variantes-cortas.md (Ale 10/12). Chequear antes de cada envío «Unpersonalized» Y esfuerzo «High» (el 10/12 otra sesión midió en paralelo y vio la cuenta pasar sola a Personalized/Medium; la baseline del paso 2 verificó Unpersonalized antes de cada envío, no el esfuerzo). No medir en paralelo con otra sesión. Lunes: reporte semanal. 9/2: evaluación final.

## Bloqueos y notas
- 14/12: GA4 8–14/12 con 0 checkout_start y 0 purchase (30 usuarios en precios). Código del evento intacto: no es error técnico. /admin/embudo y Bing Webmaster sin sesión en el Chrome de Ale: NO DISPONIBLE en el reporte del lunes.
- 11/12: GA4 tiene 0 dimensiones personalizadas: `placement` de `cta_click` no se puede leer (por eso las CTAs del 9/12 «no aparecen»). Pedido a Ale: registrar placement, cta_type, plan y destination (alcance evento). Sin eso, E1/E5/E11 solo se leen por checkout_start total.
- 11/12: informe de IA generativa de GSC abierto: mismos totales que web, sin desglose propio (no concluyente).
- 10/12: Chrome de Ale desconectado durante la corrida del arranque. Bing Webmaster, el informe de IA generativa de GSC y GA4 quedaron NO DISPONIBLES (paso 10). 11/12: GSC IA y GA4 revisados; Bing queda para el lunes.
- 14/12: lunes, reporte semanal en el log del día; GA4, embudo y Bing NO DISPONIBLES (sin Chrome).
- 11/12, 12/12 y 13/12: auto mode bloqueó clonar y pushear spanishcue-web (el proyecto solo tiene englishcue-web). Se destraba con OK escrito de Ale en el hilo de la corrida o con el repo de vuelta en Project settings.
- llms.txt muestra el anual con su fecha de cambio (paso 11). Las guías estáticas nunca llevan el precio anual.
- GA4 no está conectado en Windsor: se lee en el Chrome de Ale (Analytics, propiedad p553569142). Si Chrome está apagado: «NO DISPONIBLE».
- /admin/embudo solo cuenta eventos de servidor; checkout_start y signup_complete viven solo en GA4.
- Eventos de las CTAs del 9/12 (seo_sticky_bar, site_exit_offer) no aparecen en GA4 en 28 d: revisar el día 3 si disparan.
