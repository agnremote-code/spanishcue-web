# Prueba gratis de 7 días, sin tarjeta

Decisión de Ale (2026-12-22): «Quien deja su email o crea cuenta abre todo 7 días, una sola vez. Después paga o vuelve al plan gratis. El pase de US$1 queda como alternativa.» Reemplaza la regla anterior de no tener prueba gratis mientras exista el pase.

## Reglas

- **Duración**: `FREE_TRIAL_DAYS` en `app/site-facts.ts` (7). Todo texto y todo mail leen esa constante.
- **Una vez por email**: los 7 días corren desde que el email entró a la lista (`newsletter_subscribers.created_at`, que nunca cambia). Volver a dejar el mismo email abre la misma ventana, no una nueva.
- **Una vez por cuenta**: una fila en `access_grants` con `source = 'free_trial'` y `plan_code = 'prueba-7-dias'`. El índice único (usuario, producto, origen) y el `ON CONFLICT DO NOTHING` impiden reiniciarla. Si el email de la cuenta ya tenía ventana, la cuenta usa esa misma (aunque haya terminado).
- **Lanzamiento**: `TRIAL_LAUNCH_SECONDS` (2026-12-22 11:00 UTC). Un email anterior no tiene ventana propia: su dueño empieza la prueba al crear la cuenta gratis o, si ya tenía cuenta, con el botón «Activar mis 7 días gratis» de `/prueba` (una vez).
- **Qué abre**: todas las clases, su audio y sus archivos privados, igual que PRO. Con solo el email (sin sesión) las clases se usan en pantalla; el PDF del tema de gramática lleva un email verificado en el pie, así que pide la cuenta gratis (`/api/grammar/pdf` responde 401 `account_required`).
- **Pagar durante la prueba**: siempre se puede. Los checkouts y el muro solo rechazan el acceso pago (`paidAccessFromHeaders`), y una suscripción manda sobre la prueba (`GRANT_ORDER_SQL` en `db/accounts.ts`).
- **Alumnos de un profe**: nunca ven la prueba ni sus botones (`html.sc-student`).
- **Fichas gratis** (`/material-ele/fichas-gratis`, `/fichas-para-profes`): no llevan nada de la prueba.

## Cómo funciona

- `app/prueba/trial.ts`: reglas, token y cookies. La cookie `__Host-sc-prueba` (HttpOnly) es `v1.<id del contacto>.<fin>.<HMAC>` firmada con `AUTOESTUDIO_SHARE_SECRET` (prefijo propio). La cookie legible `sc_prueba=<fin>` solo decide qué se muestra: no abre nada.
- `worker/index.ts`: en las rutas que resuelven identidad, una cookie auténtica y vigente marca el pedido como acceso completo de prueba (`applyTrialHeaders`), nunca encima de un acceso pago ni para una cuenta deshabilitada. Los encabezados `x-chespanish-trial-*` que mande un navegador se borran antes.
- `worker/private-asset-auth.ts`: la misma regla para audio y chunks privados.
- `db/trial.ts` y `POST /api/prueba`: la prueba de una cuenta. Las cuentas nuevas la reciben solas en su primer ingreso (`app/api/auth/session`).
- `GET /api/prueba/abrir?c=<token>&returnTo=<clase>`: el enlace de los mails. Abre la prueba en ese navegador y va directo a la clase; un enlace falso o vencido no abre nada.
- Páginas guardadas en el edge (iguales para todos): `TRIAL_BOOT` marca `html.sc-trial` o `html.sc-trial-ended` desde la cookie legible, y el CSS cambia las ofertas por la barra de prueba.
- Mails: bienvenida con el botón «Abrir mis 7 días gratis» y la serie que cuenta los días (`docs/newsletter.md`).

## Límites aceptados

- Otro email es otra prueba, como en cualquier prueba sin tarjeta. En un navegador que ya gastó una, un email nuevo no abre al instante: su prueba se abre desde el mail.
- Escribir un email que ya está en la lista abre su misma ventana en ese navegador sin pasar por el buzón, así que la respuesta deja ver que ese email ya estaba y cuándo termina su prueba.
- Los documentos de una prueba sin cuenta llevan la marca `prueba:<id del contacto>`; `/admin/seguridad` la rastrea igual que una cuenta.

## Medir

- Pruebas de cuenta: `SELECT count(*) FROM access_grants WHERE source = 'free_trial'` (activas: `expires_at > unixepoch()`).
- Pruebas por email: contactos de `newsletter_subscribers` con `created_at >= '2026-12-22T11:00:00.000Z'`.
- Pagos después de una prueba: cuentas con fila `free_trial` y fila `billing` o `day_pass`.
- GA4 `cta_click`: `cta_type` `trial`, `trial_start_email`, `trial_start_account`; `placement` `trial_page`, `trial_bar`, `pricing_trial`, entre otros. Mails: `utm_campaign` `prueba_d0` y `serie3_dN`.

## Pruebas automáticas

- `tests/prueba-gratis.test.mjs`: reglas, falsificaciones, una vez por email y por cuenta, pagar durante la prueba.
- `tests/prueba-gratis-worker.test.mjs`: contra el Worker armado, con prueba se abre todo y sin ella (o con una vencida o falsa) PRO sigue cerrado.

## Cambiarla o apagarla

- Otra duración: cambiar `FREE_TRIAL_DAYS` (vale para las pruebas que empiecen después; los textos de las plantillas de Resend se editan aparte).
- Apagarla es una decisión de Ale: quitar los botones a `/prueba` y dejar de abrirla en `/api/newsletter` y en el alta de cuentas. Las pruebas ya abiertas terminan solas en su fecha.
