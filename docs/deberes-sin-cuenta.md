# Deberes para un alumno apenas se deja el email

2026-12-30. Ale pidió CTA más intensivos después de un debate de tres rondas con ChatGPT, Gemini, Grok, Venice y Perplexity. Conclusión: el problema no era la cantidad de botones. La prueba por email abría todas las clases, pero no dejaba dar deberes a un alumno, que es lo que paga el cliente que renueva. Eso pedía crear una cuenta con contraseña, y de 65 emails lo hicieron 2.

## Qué hace

1. Al dejar el email (PDF, popup, `/prueba`, `/mis-alumnos`) aparece «¿A quién le das clase esta semana?»: nombre opcional, nivel y «Crear sus deberes» (`app/deberes/StudentStart.tsx`). Es opcional: «Prefiero ver las clases» sigue debajo.
2. Sale el mensaje listo para copiar o mandar por WhatsApp. El alumno entra directo a su nivel.
3. `/mis-alumnos` muestra si empezó y cada error. El email que se manda al crear los primeros deberes abre ese panel en otro dispositivo durante 30 días.
4. La barra de la prueba ofrece dar deberes; con un alumno, dice cómo va; el último día pide seguir con ese alumno. Los muros, `/pricing` y el fin de la prueba usan lo mismo (`StudentOffer.tsx`). Solo números reales, nunca «0 errores».
5. Al entrar con una cuenta en un navegador con la cookie del panel (el de la prueba o el abierto con el enlace del email), los alumnos pasan a ella (`db/guest-learners.ts`). El email verificado solo no basta (board 2026-12-31, S1): quien escribe el email de otra persona podría meter alumnos con acceso PRO en su cuenta.

## Seguridad

- Cualquiera puede escribir el email de otra persona. Por eso el email solo nunca abre un panel: el dueño es `prueba:<suscriptor>:<azar>` y el azar viaja únicamente en la cookie firmada de ese navegador y en el email enviado a esa dirección.
- El Worker verifica la cookie y pone `x-chespanish-guest-teacher`; lo que mande el navegador se borra antes.
- Las semanas PRO del alumno se abren según la fecha guardada en la base, mientras dura la prueba. Después quedan las semanas de muestra y el progreso.
- Límites: 6 alumnos en la prueba (2 después), 3 paneles por email, un email por panel.
- Sin tablas ni migraciones nuevas: usa `autoestudio_learners` y `autoestudio_passes`.

## Medir

GA4 `cta_click`: `homework_created`, `homework_copied`, `homework_whatsapp`, `homework_panel` y los placements `trial_bar_student` y `*_student`. En la base: alumnos con `owner_id LIKE 'prueba:%'`.

Umbral para abandonar la idea, votado por las IA: el 10/1, con al menos 30 profes que vieron la pantalla, menos de 12 enlaces creados o ningún alumno que haya hecho un ejercicio.

Pruebas: `tests/deberes-sin-cuenta.test.mjs` y `tests/prueba-gratis-worker.test.mjs`.
