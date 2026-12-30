const messages: Record<string,string> = {
 invalid_alias:'Elige un apodo de 2 a 24 caracteres, con al menos una letra. No incluyas email, teléfono ni enlaces.',
 session_changed:'El acceso cambió en otra pestaña. Vuelve a abrir el enlace que quieres usar.',
 invalid_pass:'No encontramos tu acceso en este navegador. Vuelve a abrir el enlace que te mandó tu profe: sirve siempre, en cualquier dispositivo.',
 share_unavailable:'Los accesos de Autoestudio no están disponibles en este momento. Vuelve a intentarlo más tarde.',
 sign_in_required:'Ingresa a tu cuenta para administrar los accesos.',
 pro_required:'Necesitas SpanishCue PRO para crear accesos para tus alumnos.',
 free_learner_limit:'Con el plan gratis puedes dar Homework a 2 alumnos (semanas gratis de cada nivel). Con PRO, alumnos ilimitados y las 20 semanas de cada nivel.',
 guest_learner_limit:'Con tu email ya diste deberes a todos los alumnos que incluye la prueba. Crea tu cuenta gratis con ese mismo email para sumar más: tus alumnos se guardan ahí.',
 trial_required:'Deja tu email para crear los deberes de tu alumno: abre 7 días gratis, sin tarjeta.',
 panel_limit:'Ya abriste tu panel en otros dispositivos. Usa el enlace del email que te enviamos al crear el primero, o crea tu cuenta gratis.',
 forbidden_origin:'La solicitud no se pudo validar. Recarga la página e intenta de nuevo.',
 rate_limited:'Hubo demasiadas solicitudes seguidas. Espera un minuto y vuelve a intentarlo.',
 pass_revoked:'Este acceso está revocado. Puedes crear uno nuevo conservando el alumno.',
 pass_not_found:'No encontramos este acceso.', learner_not_found:'No encontramos a este alumno.',
 pass_limit:'Llegaste al límite de accesos disponibles.', invalid_level:'Elige uno de los niveles de la lista.',
 exercise_not_found:'No encontramos esa actividad.', invalid_error:'No pudimos registrar la respuesta.', invalid_event:'No pudimos registrar la actividad.', invalid_note:'Escribe una nota o elige un tema para marcar.', outside_level:'Esa semana no pertenece a tu nivel.',
};
export function shareMessage(code: unknown): string { return typeof code==='string' && messages[code] ? messages[code] : 'No pudimos completar la operación. Vuelve a intentarlo.'; }
