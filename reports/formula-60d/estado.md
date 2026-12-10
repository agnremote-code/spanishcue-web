# Fórmula SEO/GEO 60 días · estado

Tarea diaria (Ale, 10/12/2026: «pegalo y ejecuta»), del 10/12/2026 al 9/2/2027. Leer este archivo ANTES de cada corrida.

- **Día actual:** 1 hecho y verificado en prod (10/12, main bfc44964). **Mañana: día 2** (/cuanto-cuesta-spanishcue + /spanishcue-reviews · baseline GEO 20 consultas × 3 corridas).
- Log diario: `reports/formula-60d/AAAA-MM-DD.md`. Datos crudos de baseline: `/mnt/project-files/seo/formula-60d/baseline-20261210/`.

## Baseline congelada (día 1)
| Fuente | Ventana | Dato |
|---|---|---|
| GSC (Windsor) | 90 d pedidos (11/9–9/12; datos hasta 7/12) | 700 clics · 50.270 impresiones · 2.221 URLs con impresiones, 1.961 sin clics |
| GSC | 12/11–7/12 (26 d con datos) | 630 clics · 48.837 impr. · CTR 1,29 % |
| GSC | 1–7/12 vs 24–30/11 | 333 vs 175 clics · 28.894 vs 17.733 impr. |
| GA4 (p553569142) | 28 d 12/11–9/12 | 745 usuarios · 1.247 sesiones · purchase 0 · ingresos US$0 |
| /admin/embudo | histórico al 10/12 | teacher_lead 15 (11 en el período visible) · pro_subscription 1 (8/12) · day_pass_purchase 0 · conjugation_to_lesson 0 · widget_copy 0 |
| GEO ChatGPT | — | PENDIENTE (día 2) |

## Embudo por etapas (GA4, 28 d, usuarios)
visita 745 → landing_view 104 → pricing_view 59 · paywall_view 43 · signup_start 50 → signup_complete 11 → checkout_start 1 → purchase 0 (GA4) / 1 verificada en el panel (venta del 3/12, registrada el 8/12).
**Etapa que más pierde: pricing/paywall → checkout_start** (59 usuarios ven precios, 1 inicia pago). Segunda: signup_start → signup_complete (50 → 11). Define la ejecución del día 3.

## Experimentos abiertos
| # | Cambio | URL | Inicio | Evaluación | Umbral | Baseline |
|---|---|---|---|---|---|---|
| E1 | Respuesta con precios arriba (+ancla #anual) | /pricing | 10/12 | 7/1 (28 d contenido) · CTA: ≥100 sesiones | +20 % impr. o +15 % clics; checkout_start desde /pricing | GSC 90 d: 12 impr., 0 clics, pos. 3,75 · GA4 pricing_view 92 eventos/59 usuarios (28 d) |
| E2 | Tabla de precios + CTA al anual | /spanishcue-pricing | 10/12 (página nueva, sale con este PR) | 7/1 | contenido 28 d | 0 (no existía en prod) |

## Fechas fijas
- 16/12: lectura del test de títulos (día 7). No tocar títulos en prueba antes.
- 30/12: veredicto del conjugador (regla del 70 % de las 35 URLs).
- GEO completa cada 7 días desde el día 2. Lunes: reporte semanal. 9/2: evaluación final.

## Bloqueos y notas
- GA4 no está conectado en Windsor: se lee en el Chrome de Ale (Analytics, propiedad p553569142). Si Chrome está apagado: «NO DISPONIBLE».
- /admin/embudo solo cuenta eventos de servidor; checkout_start y signup_complete viven solo en GA4.
- Eventos de las CTAs del 9/12 (seo_sticky_bar, site_exit_offer) no aparecen en GA4 en 28 d: revisar el día 3 si disparan.
