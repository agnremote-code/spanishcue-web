/**
 * FUENTE ÚNICA de precios y cifras públicas de SpanishCue (Ale, 2026-12-01).
 *
 * Todo número que ve un profesor —cantidad de clases, precio mensual, anual, pase, plan Centro,
 * plan gratuito, plazas y cierre del precio fundador— sale de este archivo. No escribas importes
 * ni conteos a mano en páginas, textos, mails o configuración de cobro: importá de acá.
 *
 * Reglas del dueño (2026-12-01):
 * - El plan destacado es el ANUAL; el mensual va como alternativa secundaria.
 * - El anual nunca baja de US$79 (ANNUAL_FLOOR_CENTS).
 * - Prueba gratis (Ale, 2026-12-22, reemplaza «nada de mes de prueba gratis mientras exista el pase de US$1»):
 *   «7 días gratis sin tarjeta. Quien deja su email o crea cuenta abre todo 7 días, una sola vez. Después paga o
 *   vuelve al plan gratis. El pase de US$1 queda como alternativa.» Reglas y código en app/prueba/trial.ts. Sigue sin
 *   existir una prueba gratis CON tarjeta: ninguna suscripción empieza con un primer período de US$0.
 * - El mensual de US$12,90 es un TEST de un mes: al terminar vuelve al precio mensual habitual
 *   (REGULAR_MONTHLY_CENTS). Las suscripciones ya creadas conservan el precio con el que se crearon.
 */

/** Clases que el sitio anuncia: el catálogo de la portada con las variantes de nivel agrupadas
 * (rutas de clase reales: 375). Es la cifra elegida por Ale el 2026-12-01. */
export const SITE_CLASS_COUNT: number = 402;
/** Rutas (categorías) de la biblioteca con clases publicadas: gramática, conversación, escucha, fonética y vocabulario.
 * tests/catalog-fact.test.mjs la mantiene igual al catálogo. */
export const SITE_ROUTE_COUNT: number = 5;

/** Mensual habitual (desde el 2026-11-04; Ale, 2026-12-03: «el precio base es 19,90»). El test de
 * US$12,90 (2026-12-01 a 2026-12-03) terminó: quienes se suscribieron a ese precio lo conservan. */
export const REGULAR_MONTHLY_CENTS: number = 1990;
/** Mensual que se vende hoy. */
export const MONTHLY_CENTS: number = REGULAR_MONTHLY_CENTS;
/** Plan de 3 meses (Ale, 2026-12-03: para el profe que no quiere anual ni compromiso mensual; precio
 * elegido por Claude entre el mensual y el anual). Solo con tarjeta (Paddle), sin cambios en el catálogo. */
export const QUARTERLY_CENTS: number = 3990;
export const QUARTERLY_MONTHS = 3;

/** Anual: el plan destacado. Desde el cierre del precio fundador (15/12/2026) es US$99 (POST_FOUNDER_ANNUAL_CENTS). */
export const ANNUAL_CENTS: number = 9900;
/** Precio fundador del anual (2026-12-01 a 2026-12-14). Cerrado: solo para validar suscripciones ya creadas
 * (conservan su precio) y para nombrarlo en los textos «el precio fundador de US$89 cerró». */
export const FOUNDER_ANNUAL_CENTS: number = 8900;
/** Suelo del anual: ninguna oferta lo deja por debajo de esto. */
export const ANNUAL_FLOOR_CENTS: number = 7900;
/** Anual anterior (2026-11-04 a 2026-12-01). Solo para validar suscripciones ya creadas. */
export const PREVIOUS_ANNUAL_CENTS: number = 15000;

/** Pase de un día: un pago, 24 horas, sin renovación. */
export const DAY_PASS_CENTS: number = 100;
export const DAY_PASS_HOURS: number = 24;

/** «Pack de gramática por nivel» (Ale 2026-12-03, «hacé packs, precios elegilo vos»): every PRO grammar
 * class of one CEFR level, one payment, permanent. Sits between the single class (US$4,90) and the year. */
export const LEVEL_PACK_CENTS: number = 2490;

/** Plan Centro: anual, hasta 5 docentes, licencia para 300 alumnos. */
export const CENTRO_ANNUAL_CENTS: number = 24900;
export const CENTRO_TEACHERS: number = 5;
export const CENTRO_STUDENTS: number = 300;

/** Plan gratuito: sin tarjeta. */
export const FREE_PLAN_CLASSES: number = 3;
/** Prueba gratis sin tarjeta: días con todas las clases abiertas, una vez por email (Ale, 2026-12-22; app/prueba/trial.ts). */
export const FREE_TRIAL_DAYS: number = 7;
export const FREE_PLAN_3D_WORLDS: number = 1;
/** Students a free teacher can give homework to (the server rule is FREE_HOMEWORK_LEARNERS, app/autoestudio/share/server.ts). */
export const FREE_PLAN_HOMEWORK_STUDENTS = 2;
/** Students a teacher may give homework to with only an email, while the free trial runs (app/deberes/guest-panel.ts). */
export const TRIAL_EMAIL_HOMEWORK_STUDENTS = 6;

/** Precio fundador: hasta 1.000 plazas por entorno (las restantes las calcula el servidor con
 * este límite: /api/billing/founder-status → remaining) y fecha de cierre. */
export const FOUNDER_LIMIT: number = 1000;
export const FOUNDER_PRICE_CLOSES_AT = "2026-12-15";
/** Fin del precio fundador: medianoche del 15/12 en Buenos Aires (el negocio opera desde CABA). */
export const FOUNDER_PRICE_CLOSES_AT_MS = Date.parse(`${FOUNDER_PRICE_CLOSES_AT}T00:00:00-03:00`);
/** «15/12». */
export function founderClosesLabel() {
  const [, month, day] = FOUNDER_PRICE_CLOSES_AT.split("-");
  return `${day}/${month}`;
}
/** Anual después del cierre del precio fundador (Ale, 2026-12-03, tarjeta «El anual sube a US$99 el 15/12»):
 * desde FOUNDER_PRICE_CLOSES_AT_MS el anual NUEVO cuesta esto; quien se suscribió a FOUNDER_ANNUAL_CENTS lo conserva. */
export const POST_FOUNDER_ANNUAL_CENTS: number = 9900;
/** El anual que se cobra en un momento dado (reloj del servidor en el checkout): el cierre es automático. */
/** True until the founder price closes (server clock). */
export function founderPriceOpen(nowMs: number = Date.now()) {
  return nowMs < FOUNDER_PRICE_CLOSES_AT_MS;
}
export function annualCentsAt(nowMs: number = Date.now()) {
  return nowMs >= FOUNDER_PRICE_CLOSES_AT_MS ? POST_FOUNDER_ANNUAL_CENTS : FOUNDER_ANNUAL_CENTS;
}
/** Owner copy (2026-12-01): the founder counter, completed 2026-12-03 with what really changes on the close. */
/** 2026-12-11 (thread «fuga de precios»): the remaining-places number left the copy. With ~1,000 places left it read
 * as «nobody buys» (abundance, not scarcity), so the founder line now carries only the real deadline: the last day at
 * the founder price (the day before FOUNDER_PRICE_CLOSES_AT, Buenos Aires) with its weekday. `remaining` is kept in
 * the signature for callers; it no longer shows. */
export function founderLastDayLabel() {
  const last = new Date(FOUNDER_PRICE_CLOSES_AT_MS - 3 * 3600 * 1000 - 1);
  const weekday = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"][last.getUTCDay()];
  return `${weekday} ${String(last.getUTCDate()).padStart(2, "0")}/${String(last.getUTCMonth() + 1).padStart(2, "0")}`;
}
export function founderCountdownCopy(remaining?: number) {
  void remaining;
  return { counter: `Precio fundador: ${usd(FOUNDER_ANNUAL_CENTS)}/año para siempre, hasta el ${founderLastDayLabel()}. Desde el ${founderClosesLabel()} el anual cuesta ${usd(POST_FOUNDER_ANNUAL_CENTS)}.` };
}
/** Annual labels at a given annual price (the checkout and /pricing use the price the server charges now). */
export function annualLabels(cents: number, locale: Locale = "es") {
  const saving = Math.round((1 - cents / (12 * MONTHLY_CENTS)) * 100);
  return locale === "es"
    ? { annual: `${usd(cents, "es")}/año`, perClass: `${usd(Math.round(cents / SITE_CLASS_COUNT), "es")} por clase`, save: `Ahorras ${saving} %`, saveUpper: `AHORRAS ${saving} %` }
    : { annual: `${usd(cents, "en")}/year`, perClass: `${usd(Math.round(cents / SITE_CLASS_COUNT), "en")} per lesson`, save: `Save ${saving}%`, saveUpper: `SAVE ${saving}%` };
}

export const FEATURED_PLAN = "annual" as const;

/** Ahorro del anual frente a 12 meses del mensual vigente, en %. */
export const ANNUAL_SAVING_PERCENT = Math.round((1 - ANNUAL_CENTS / (12 * MONTHLY_CENTS)) * 100);
/** El anual por mes, en centavos (redondeado). */
export const ANNUAL_PER_MONTH_CENTS = Math.round(ANNUAL_CENTS / 12);
/** El ancla del anual (Ale, 2026-12-03): el año dividido por las clases que abre, en centavos. */
export const ANNUAL_PER_CLASS_CENTS = Math.round(ANNUAL_CENTS / SITE_CLASS_COUNT);
/** Ahorro del plan de 3 meses frente a 3 meses del mensual, en %. */
export const QUARTERLY_SAVING_PERCENT = Math.round((1 - QUARTERLY_CENTS / (QUARTERLY_MONTHS * MONTHLY_CENTS)) * 100);

export type Locale = "es" | "en";

/** Importe sin prefijo: «12,90» (es) / «12.90» (en); los enteros van sin decimales: «89». */
export function amount(cents: number, locale: Locale = "es") {
  const whole = cents % 100 === 0;
  const text = whole ? String(cents / 100) : (cents / 100).toFixed(2);
  return locale === "es" ? text.replace(".", ",") : text;
}

/** «US$12,90» (es) / «US$12.90» (en). */
export function usd(cents: number, locale: Locale = "es") {
  return `US$${amount(cents, locale)}`;
}

/** «$1», «$89»: la forma corta de los textos literales del pase. */
export function dollars(cents: number, locale: Locale = "es") {
  return `$${amount(cents, locale)}`;
}

/** Etiquetas listas para usar en el sitio. */
export const PRICE_LABELS = {
  es: {
    monthly: `${usd(MONTHLY_CENTS, "es")}/mes`,
    monthlyLong: `${usd(MONTHLY_CENTS, "es")} al mes`,
    annual: `${usd(ANNUAL_CENTS, "es")}/año`,
    annualLong: `${usd(ANNUAL_CENTS, "es")} al año`,
    dayPass: `${dollars(DAY_PASS_CENTS, "es")} / ${DAY_PASS_HOURS} horas`,
    centro: `${usd(CENTRO_ANNUAL_CENTS, "es")}/año`,
    save: `Ahorras ${ANNUAL_SAVING_PERCENT} %`,
    saveUpper: `AHORRAS ${ANNUAL_SAVING_PERCENT} %`,
    free: `${FREE_PLAN_CLASSES} clases y ${FREE_PLAN_3D_WORLDS} mundo 3D, sin tarjeta`,
    classes: `${SITE_CLASS_COUNT} clases`,
    quarterly: `${usd(QUARTERLY_CENTS, "es")}/3 meses`,
    quarterlyLong: `${usd(QUARTERLY_CENTS, "es")} cada 3 meses`,
    perClass: `${usd(ANNUAL_PER_CLASS_CENTS, "es")} por clase`,
  },
  en: {
    monthly: `${usd(MONTHLY_CENTS, "en")}/month`,
    monthlyLong: `${usd(MONTHLY_CENTS, "en")} a month`,
    annual: `${usd(ANNUAL_CENTS, "en")}/year`,
    annualLong: `${usd(ANNUAL_CENTS, "en")} a year`,
    dayPass: `${dollars(DAY_PASS_CENTS, "en")} / ${DAY_PASS_HOURS} hours`,
    centro: `${usd(CENTRO_ANNUAL_CENTS, "en")}/year`,
    save: `Save ${ANNUAL_SAVING_PERCENT}%`,
    saveUpper: `SAVE ${ANNUAL_SAVING_PERCENT}%`,
    free: `${FREE_PLAN_CLASSES} lessons and ${FREE_PLAN_3D_WORLDS} 3D world, no card`,
    classes: `${SITE_CLASS_COUNT} lessons`,
    quarterly: `${usd(QUARTERLY_CENTS, "en")}/3 months`,
    quarterlyLong: `${usd(QUARTERLY_CENTS, "en")} every 3 months`,
    perClass: `${usd(ANNUAL_PER_CLASS_CENTS, "en")} per lesson`,
  },
} as const;

export function priceLabels(locale: Locale) {
  return PRICE_LABELS[locale];
}
