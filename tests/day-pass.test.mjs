import assert from 'node:assert/strict';
import test from 'node:test';
import { build } from 'esbuild';
import { readFile } from 'node:fs/promises';

const load = async (contents) => {
  const built = await build({ stdin: { contents, resolveDir: process.cwd() }, bundle: true, write: false, format: 'esm', platform: 'node' });
  return import(`data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text).toString('base64')}`);
};
const p = await load('export * from "./app/day-pass"; export * from "./app/paddle-server"; export * from "./app/promo-config"; export * from "./app/firebase-session"; export { dayPassExpiresFromHeaders } from "./app/day-pass-headers";');

const f = await load('export * from "./app/site-facts";');
const monthly = 'pri_01m6k17xns79tsteephk45n7qq', trialId = 'pri_01m3xv2ybze2yve1phknvm3r4b', annualId = 'pri_01m6k19ak3sep13j06ysgrxzp7';
const cfg = { apiKey: 'test', clientToken: 'test', webhookSecret: 'test', priceId: monthly, trialPriceId: trialId, annualPriceId: annualId };
const passTxn = (over = {}) => ({
  id: 'txn_01passpasspasspasspasspass', status: 'completed', subscription_id: null, currency_code: 'USD',
  customer_id: 'ctm_buyer', customer: { id: 'ctm_buyer', email: 'profe@example.com' }, billed_at: '2026-12-01T10:00:00Z',
  custom_data: { spanishcue_claim_id: 'claim1', spanishcue_checkout_offer: 'daypass' },
  items: [{ quantity: 1, price: { ...p.paddleDayPassPrice(), id: 'pri_01passnoncatalog000000000' } }],
  details: { totals: { total: '100' } },
  ...over,
});

test('day pass price: one payment of US$1 on the PRO product, no billing cycle, no trial, owner literal name', () => {
  const price = p.paddleDayPassPrice();
  assert.equal(price.unit_price.amount, '100');
  assert.equal(price.billing_cycle, undefined);
  assert.equal(price.trial_period, undefined);
  assert.equal(price.name, 'Pase de un día · SpanishCue');
  assert.equal(price.description, '24 horas de acceso a las 396 clases. Pago único, sin renovación.');
});

test('day pass transaction: only a completed US$1 one-time non-catalog price owned by the claim counts', () => {
  assert.equal(p.validPaddleDayPassTransaction(passTxn(), cfg, 'claim1', 'spanishcue_claim_id'), true);
  assert.equal(p.validPaddleDayPassTransaction(passTxn(), cfg, 'other', 'spanishcue_claim_id'), false);
  assert.equal(p.validPaddleDayPassTransaction(passTxn({ status: 'billed' }), cfg, 'claim1', 'spanishcue_claim_id'), false);
  assert.equal(p.validPaddleDayPassTransaction(passTxn({ subscription_id: 'sub_x' }), cfg, 'claim1', 'spanishcue_claim_id'), false);
  assert.equal(p.validPaddleDayPassTransaction(passTxn({ details: { totals: { total: '0' } } }), cfg, 'claim1', 'spanishcue_claim_id'), false);
  const recurring = passTxn();
  recurring.items[0].price.billing_cycle = { interval: 'month', frequency: 1 };
  assert.equal(p.validPaddleDayPassTransaction(recurring, cfg, 'claim1', 'spanishcue_claim_id'), false);
  const catalog = passTxn();
  catalog.items[0].price.id = monthly;
  assert.equal(p.validPaddleDayPassTransaction(catalog, cfg, 'claim1', 'spanishcue_claim_id'), false);
});

test('day pass period: 24 hours from the moment Paddle billed it', () => {
  const period = p.dayPassPeriod(passTxn());
  assert.equal(period.paidAt, Date.parse('2026-12-01T10:00:00Z') / 1000);
  assert.equal(period.paidThrough - period.paidAt, 24 * 3600);
});

test('year after the pass: US$88 the first year, then US$89, recognised only with exact terms', () => {
  const price = { ...p.paddleAnnualPassPrice(), id: 'pri_01annual88noncatalog00000' };
  const start = '2026-12-01T00:00:00Z', end = '2027-12-01T00:00:00Z';
  const txn = { id: 'txn_a88', status: 'completed', subscription_id: 'sub_a88', customer_id: 'ctm_t', currency_code: 'USD', custom_data: { spanishcue_user_id: 't' }, items: [{ quantity: 1, price }], billing_period: { starts_at: start, ends_at: end }, details: { totals: { total: '8800' } } };
  const sub = { id: 'sub_a88', status: 'trialing', customer_id: 'ctm_t', custom_data: { spanishcue_user_id: 't' }, items: [{ quantity: 1, price }], current_billing_period: { starts_at: start, ends_at: end } };
  assert.equal(p.paddleOffer(txn, cfg), 'annual88');
  const payment = p.paddleCompletedPayment(txn, sub, cfg);
  assert.ok(payment);
  assert.equal(payment.isTrial, true);
  assert.equal(payment.amountCents, 8800);
  assert.equal(p.validatePaddleSubscription(sub, cfg, 't'), true);
  const wrong = structuredClone(txn);
  wrong.items[0].price.trial_period.unit_price.amount = '100';
  assert.equal(p.paddleOffer(wrong, cfg), null);
});

test('pass end travels only in a server header that the Worker strips and resets', () => {
  const forged = new Headers({ 'x-chespanish-day-pass-expires': '9999999999' });
  assert.equal(p.authenticatedRequestHeaders(forged, null).get('x-chespanish-day-pass-expires'), null);
  const user = { uid: 'u', email: 'a@b.c', emailVerified: true, displayName: null };
  const account = { userId: 'acc', email: 'a@b.c', displayName: null, role: 'teacher', status: 'active', accessLevel: 'full', accessSource: 'day_pass', accessExpiresAt: 1800000000 };
  const headers = p.authenticatedRequestHeaders(forged, user, account);
  assert.equal(headers.get('x-chespanish-day-pass-expires'), '1800000000');
  assert.equal(p.dayPassExpiresFromHeaders(headers), 1800000000);
  const billing = p.authenticatedRequestHeaders(forged, user, { ...account, accessSource: 'billing' });
  assert.equal(billing.get('x-chespanish-day-pass-expires'), null);
});

test('entitlement: a day pass grant counts only while it has not expired (server-side)', async () => {
  const accounts = await readFile('db/accounts.ts', 'utf8');
  assert.match(accounts, /g\.source = 'day_pass'/);
  assert.match(accounts, /g\.expires_at IS NULL OR g\.expires_at > \?/);
  const grant = await readFile('db/day-pass.ts', 'utf8');
  assert.match(grant, /'day_pass'/);
  assert.match(grant, /expires_at = MAX\(/);
});

test('webhook, confirm, claim and bind all handle the day pass without a subscription', async () => {
  for (const file of ['app/api/billing/paddle/webhook/route.ts', 'app/api/billing/paddle/confirm/route.ts', 'app/api/billing/claim/bind/route.ts', 'app/guest-purchase-verification.ts']) {
    assert.match(await readFile(file, 'utf8'), /isPaddleDayPassCheckout\(/, file);
  }
  assert.match(await readFile('db/purchase-binding.ts', 'utf8'), /grantDayPass\(/);
  const checkout = await readFile('app/api/billing/paddle/checkout/route.ts', 'utf8');
  assert.match(checkout, /annualPassOfferSource\(/);
});

test('pass pages carry the owner copy literally (amounts from app/site-facts.ts)', async () => {
  // The amounts render exactly as the owner wrote them: $1, $88 and $7,33.
  assert.equal(f.dollars(f.DAY_PASS_CENTS), '$1');
  assert.equal(f.dollars(f.FOUNDER_ANNUAL_CENTS - f.DAY_PASS_CENTS), '$88');
  assert.equal(f.dollars(Math.floor((f.FOUNDER_ANNUAL_CENTS - f.DAY_PASS_CENTS) / 12)), '$7,33');
  const pase = await readFile('app/pase/page.tsx', 'utf8');
  for (const text of ['Un día entero. Todas las clases. {dollars(DAY_PASS_CENTS)}.', 'Empezar mis 24 horas · ${dollars(DAY_PASS_CENTS)}', 'Pago único. No se renueva. No hace falta cuenta hasta después.', 'Qué no es esto', 'La garantía de 30 días aplica a la suscripción anual, no al pase.']) assert.ok(pase.includes(text), text);
  assert.match(pase, /index: true/);
  const thanks = await readFile('app/pase/gracias/page.tsx', 'utf8');
  for (const text of ['Tienes 24 horas. Empieza por aquí.', 'Quedarme el año por ${dollars(FOUNDER_ANNUAL_CENTS - DAY_PASS_CENTS)}', 'Solo quiero el día', 'Son {dollars(Math.floor((FOUNDER_ANNUAL_CENTS - DAY_PASS_CENTS) / 12))} al mes. Menos de lo que cuesta un cuaderno.']) assert.ok(thanks.includes(text), text);
  const ended = await readFile('app/pase/terminado/page.tsx', 'utf8');
  for (const text of ['Tus 24 horas han terminado.', 'Recuperar el acceso', 'Solo las fichas gratis']) assert.ok(ended.includes(text), text);
  const banner = await readFile('app/pase/DayPassBanner.tsx', 'utf8');
  for (const text of ['Pase de un día · quedan', 'Quedarme el año por {dollars(FOUNDER_ANNUAL_CENTS - DAY_PASS_CENTS)}', 'de tu pase', 'Sigue con el año por {dollars(FOUNDER_ANNUAL_CENTS - DAY_PASS_CENTS)}', 'Te quedan 4 horas de pase.', 'Seguir por {dollars(FOUNDER_ANNUAL_CENTS - DAY_PASS_CENTS)}', 'Dejarlo', '@media print']) assert.ok(banner.includes(text), text);
});

test('founder close (owner copy 2026-12-01): real counter and 15/12, no US$24,90 promise, Centro last on /pricing', async () => {
  const facts = await load('export * from "./app/site-facts";');
  const copy = facts.founderCountdownCopy(998);
  // Completed 2026-12-03 (Ale's card «El anual sube a US$99 el 15/12»): the counter says what really changes.
  // 2026-12-11: the remaining-places number left the copy («998 plazas» read as nobody buys); only the real deadline stays.
  assert.equal(copy.counter, 'Precio fundador: US$89/año para siempre, hasta el lunes 14/12. Desde el 15/12 el anual cuesta US$99.');
  assert.ok(!copy.counter.includes('998'));
  assert.equal(copy.rise, undefined);
  assert.ok(!(await readFile('app/acceso/CheckoutButton.tsx', 'utf8')).includes('24,90'));
  assert.equal(facts.FOUNDER_PRICE_CLOSES_AT_MS, Date.parse('2026-12-15T03:00:00Z'));
  const status = await readFile('app/api/billing/founder-status/route.ts', 'utf8');
  assert.match(status, /founderClose: \{ closesAt: FOUNDER_PRICE_CLOSES_AT, open: Date\.now\(\) < FOUNDER_PRICE_CLOSES_AT_MS/);
  const button = await readFile('app/acceso/CheckoutButton.tsx', 'utf8');
  assert.match(button, /founderCountdownCopy\(founder\.remaining\)\.counter/);
  const pricing = await readFile('app/pricing/page.tsx', 'utf8');
  assert.ok(pricing.indexOf('className="pricing-pro"') < pricing.indexOf('className="pricing-centro"'));
  assert.ok(pricing.includes('las tres clases incluidas'));
});

const mail = await load('export * from "./server/pass-ended-mail";');

test('pass ended mail: offers the year at US$88 with the dollar off and links /pase/terminado', () => {
  const message = mail.passEndedMessage();
  assert.match(message.subject, /US\$88/);
  assert.match(message.text, /US\$88/);
  assert.match(message.text, /US\$89/);
  assert.match(message.text, /30 días de garantía/);
  assert.ok(message.html.includes('https://spanishcue.com/pase/terminado?utm_source=resend&amp;utm_medium=email&amp;utm_campaign=pase_fin'));
});

test('pass ended mail: scheduled once per transaction, 10 minutes after the pass ends, never throws', async () => {
  const calls = [];
  const fetcher = async (url, init) => { calls.push({ url, init }); return new Response('{"id":"x"}', { status: 200 }); };
  const now = Math.floor(Date.now() / 1000), paidThrough = now + 86400;
  const txn = 'txn_' + 'a'.repeat(26);
  assert.equal(await mail.schedulePassEndedMail({ RESEND_API_KEY: 'k' }, { transactionId: txn, email: 'profe@example.com', paidThrough }, fetcher), true);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].init.headers['idempotency-key'], `pase-fin/${txn}`);
  const body = JSON.parse(calls[0].init.body);
  assert.deepEqual(body.to, ['profe@example.com']);
  assert.equal(body.scheduled_at, new Date((paidThrough + 600) * 1000).toISOString());
  // No key, no email, a bad transaction id or an old replay: nothing is sent.
  assert.equal(await mail.schedulePassEndedMail({}, { transactionId: txn, email: 'profe@example.com', paidThrough }, fetcher), false);
  assert.equal(await mail.schedulePassEndedMail({ RESEND_API_KEY: 'k' }, { transactionId: txn, email: null, paidThrough }, fetcher), false);
  assert.equal(await mail.schedulePassEndedMail({ RESEND_API_KEY: 'k' }, { transactionId: 'txn_x', email: 'profe@example.com', paidThrough }, fetcher), false);
  assert.equal(await mail.schedulePassEndedMail({ RESEND_API_KEY: 'k' }, { transactionId: txn, email: 'profe@example.com', paidThrough: now - 3 * 86400 }, fetcher), false);
  assert.equal(calls.length, 1);
  // A failing fetch never throws.
  assert.equal(await mail.schedulePassEndedMail({ RESEND_API_KEY: 'k' }, { transactionId: txn, email: 'profe@example.com', paidThrough }, async () => { throw new Error('down'); }), false);
});

test('webhook schedules the pass ended mail after a verified day pass', async () => {
  const route = await readFile('app/api/billing/paddle/webhook/route.ts', 'utf8');
  const pass = route.indexOf('event: "day_pass_purchase"');
  const scheduled = route.indexOf('schedulePassEndedMail(env');
  assert.ok(pass > 0 && scheduled > pass && scheduled < route.indexOf('finishPaddleWebhook', pass));
});
