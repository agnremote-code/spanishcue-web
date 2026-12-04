# SPANISHCUE PRO billing contract

## Commercial invariant

- Product: `spanishcue-pro`.
- Offer (since 2026-12-03, owner order): USD 19.90 every month again (Paddle catalog `pri_01m6k17xns79tsteephk45n7qq`, PayPal Live `P-6KF00654VL845614NNLVQQNY`), USD 89 every year featured first (non-catalog Paddle price), and a new 3-month plan at USD 39.90 every 3 months by card (non-catalog Paddle price, `month` × 3, no trial). Subscriptions created on the USD 12.90 test (2026-12-01 to 2026-12-03, Paddle non-catalog and PayPal `P-3BD325196L6259056NMHLFBI`) keep that price. From 2026-12-15 00:00 ART (founder close, owner card) new annual checkouts cost USD 99 (`POST_FOUNDER_ANNUAL_CENTS`, server clock); USD 89 annual subscribers keep their price. All amounts live in `app/site-facts.ts`.
- Offer (since 2026-11-04): USD 19.90 every month (Paddle `pri_01m6k17xns79tsteephk45n7qq`, PayPal Live `P-6KF00654VL845614NNLVQQNY`) or USD 150.00 every year by card (Paddle `pri_01m6k19ak3sep13j06ysgrxzp7`), automatic renewal, no trial and no setup fee. The new IDs are pinned in `app/paddle-config.ts` and `app/billing-config.ts`.
- Legacy prices stay valid only for subscriptions already on them: Paddle monthly `pri_01m38sk06dtyhga2d4h36rt5dc` (USD 15.50, earlier 15.00), Paddle annual `pri_01m684zshhms5kzznb7s3kjfss` (USD 129), PayPal Founder `P-4YG87078YY366283WNKYNVLI` (USD 15.00). PayPal Sandbox keeps USD 15.00.
- Founder allocation: at most 1,000 per environment, shared across PayPal and Paddle, assigned only after the first valid payment is persisted and the verified buyer binds it to an account.
- PayPal subscription approval or `ACTIVE` status never grants PRO by itself.
- Historical provider transactions keep their original facts. This implementation does not rewrite legitimate old agreements.

The constants live in `app/billing-config.ts`. Runtime configuration may reduce the enabled founder capacity but cannot raise it above 1,000 or change the accepted settled amount.

## Promo week «primera semana por US$0,99» (owner order, 2026-11-17)

Source of truth: `app/promo-config.ts`. New teachers pay USD 0.99 for the first 10 days (7 days until 2026-11-26; owner change of 2026-11-26) and the same subscription then renews at the regular USD 19.90 every month until cancelled. The promo can be started until the end of 30 November 2026 (Argentina); subscriptions started before that keep working afterwards. Nothing above changes: no existing plan, price or subscription is edited.

- **Account required, first subscription only.** `offer: "promo"` is refused without a signed-in account (`promo_account_required`), after the end date (`promo_ended`) and for an account with any earlier payment (`promo_not_eligible`, `promoWeekEligible`). The regular monthly and annual offers keep checkout before account creation.
- **Trial length (2026-11-26).** `PROMO_WEEK_DAYS` is 10. Subscriptions created on the original 7-day terms (`PROMO_LEGACY_DAYS`) stay valid and keep exactly 7 days; nothing new is offered on them. The names keep «WEEK» for continuity.
- **Paddle.** The transaction carries one non-catalog price of the PRO product (`paddlePromoPrice`): USD 19.90 monthly with a 10-day paid trial at USD 0.99, payment method required, tax included. It has no pinned ID; `paddleOffer` accepts it only with exactly those terms, on that product, and never on a catalog price ID. `paddleOffer` also accepts the original 7-day trial, and the granted period must match the price's own trial length. The USD 0.99 charge is a paid trial (`trial_paid`, ten days of access, or seven on the original terms, no Founder slot); the first USD 19.90 is `first_subscription_paid`. It does not stack with the referral discount.
- **PayPal.** Its own plan on the PRO product: one `TRIAL` cycle of 10 days (`DAY` × 10) at USD 0.99, then `REGULAR` monthly at USD 19.90, no setup fee, named «SpanishCue PRO · 10 días US$0.99, luego US$19.90/mes». The original 7-day plan `P-3BW31966S0028752HNL6KR5Y` (one `TRIAL` week, 2026-11-17) is kept in `PAYPAL_LIVE_PROMO_LEGACY_PLAN_ID` only so subscriptions on it stay valid (`paypalPromoPlanDays` returns 7 for it, 10 for the new plan; the refresh route grants that many days). The new Live plan `P-87F77087HH263243MNMEGHGQ` was created once by the server on 2026-11-26 (owner order) and is pinned in `PAYPAL_LIVE_PROMO_PLAN_ID`; in Live only it and the original plan count as promo plans. `ensurePaypalPromoPlan` only ever returns the 10-day plan. In Sandbox it finds the plan by its exact name and, only when PayPal has none, creates it once with a fixed `PayPal-Request-Id` (this is the single owner-authorized exception to "never create PayPal resources"). A subscription or a USD 0.99 payment on that plan is accepted only after the plan is fetched from PayPal and `validatePaypalPromoPlan` confirms its terms (`withPaypalPromoPlan`).
- **Disclosure and reminder.** Every promo button sits next to the sentence stating the automatic USD 19.90 monthly renewal after the first 10 days and that it can be cancelled anytime (short App Store style notice since 2026-11-18; no end date in the copy). When the paid week is recorded, `server/promo-reminder.ts` schedules the reminder 7 days before the first full charge (`PROMO_REMINDER_DAYS_BEFORE`; Visa asks for at least 7 days and Mastercard for 3 to 7 when a trial is longer than 7 days) plus three onboarding mails on days 0, 2 and 8 (create the first student, send the first homework, look at the results; skipped when they would land after the charge). All idempotent per subscription, best effort, and only when the Worker has `RESEND_API_KEY`. Paddle also sends its own reminder at least 7 days before a trial longer than 7 days ends.
- **Launch check.** `GET /api/billing/promo-status` reports, without secrets, whether Paddle accepts the promo price (a preview that creates nothing) and which PayPal plan carries the promo. The production smoke prints it as a notice.

## 10% off the first month (owner order, 2026-11-24)

Source of truth: `DISCOUNT_10_*` in `app/promo-config.ts`. A signed-in teacher without PRO pays USD 17.91 (10% off) for the first month by card, then the same subscription renews at the regular USD 19.90 every month until cancelled. No catalog price, PayPal plan or existing subscription changes.

- **Where.** A dismissible card in the library for signed-in FREE accounts (`app/DiscountOfferCard.tsx`) links to `/acceso?oferta=descuento10`, where the checkout shows the 10% button in place of the promo week. The card stays hidden while the USD 0.99 promo week is open to that teacher (`discount10Visible`), so the two offers never show together.
- **Account required.** `offer: "discount10"` on `/api/billing/paddle/checkout` is refused without a signed-in account (`discount_account_required`) and, like every offer, for PRO accounts. It does not stack with the referral discount.
- **Paddle only.** The transaction carries one non-catalog price of the PRO product (`paddleDiscount10Price`): USD 19.90 monthly with a one-month paid trial at USD 17.91, payment method required, tax included. `paddleOffer` accepts it only with exactly those terms and never on a catalog price ID. The USD 17.91 charge is recorded as a paid trial (28 to 31 days of access, no Founder slot); the first USD 19.90 is `first_subscription_paid`. There is no PayPal version.

## Trust and access boundary

The Worker verifies Firebase, resolves the stable internal `users.id`, and replaces all browser-supplied `x-chespanish-*` headers. Page, API, JavaScript and premium media authorization consumes only those server-created headers and persisted `access_grants`. Owner access remains a separate role and is never inferred from an authenticated teacher.

The payment state machine is:

1. `APPROVAL_PENDING` / `APPROVED`: PayPal checkout exists; no access and no founder allocation.
2. `ACTIVE`: provider lifecycle fact only; still no access without a settled payment.
3. `PAYMENT.SALE.COMPLETED`: verify webhook signature, fetch the subscription from the matching PayPal environment, validate subscription ID, `custom_id`, plan, product, USD 15.00 amount and monthly terms, then persist payment and access.
4. Renewal: a distinct provider payment extends `paid_through`; it never emits another first-paid event or founder assignment.
5. Cancellation: stop PayPal renewals and keep access until persisted `paid_through`.
6. Failed/suspended/expired: do not invent a new period; authorization naturally ends at `paid_through`.
7. Refund/reversal: update the referenced settled payment. Access remains only if another completed paid period still covers the current time.

Webhook IDs, provider payment IDs, checkout locks, founder assignments and outbox keys have database uniqueness constraints. Provider lifecycle timestamps reject late state regressions. Failed or stale webhook work is retryable; PayPal reconciliation runs only on explicit checkout return/account actions, not on each view.

## Environment contract

Sandbox and Live use separate API endpoints, resource IDs, webhook IDs, client credentials, subscription identities, payment identities, checkout locks and founder allocation. Generic legacy `PAYPAL_*` names are accepted only as a Sandbox compatibility bridge; Live never reads them.

Secure runtime names (values never belong in Git):

- `PAYPAL_ENV`
- `PAYPAL_SANDBOX_CLIENT_ID`, `PAYPAL_SANDBOX_CLIENT_SECRET`, `PAYPAL_SANDBOX_PRODUCT_ID`, `PAYPAL_SANDBOX_FOUNDER_PLAN_ID`, `PAYPAL_SANDBOX_WEBHOOK_ID`
- `PAYPAL_LIVE_CLIENT_ID`, `PAYPAL_LIVE_CLIENT_SECRET`, `PAYPAL_LIVE_PRODUCT_ID`, `PAYPAL_LIVE_FOUNDER_PLAN_ID`, `PAYPAL_LIVE_WEBHOOK_ID`
- `PAYPAL_PUBLIC_CHECKOUT_ENABLED`
- `PAYPAL_LIVE_SUPERVISED_USER_ID`

- `PADDLE_API_KEY` (server-only secret)
- `PADDLE_CLIENT_TOKEN` (safe for Paddle.js, still kept out of Git)
- `PADDLE_PRICE_ID`
- `PADDLE_WEBHOOK_SECRET` (server-only secret)
- `FOUNDER_OFFER_ENABLED`, `FOUNDER_OFFER_CODE`, `FOUNDER_LIMIT`, `FOUNDER_PRICE_USD` (display/runtime offer configuration read by `app/billing-config.ts`; the limit is clamped to 1–1,000 and D1 founder state remains authoritative)
- `ANALYTICS_CONVERSIONS_ENABLED` (server-only gate for first-paid conversion reporting; only honoured when `PAYPAL_ENV=live`)

The source of truth for these names is the code (`app/billing-config.ts`, `app/paddle-config.ts`, `app/paypal-server.ts`) and `.env.example`. Values are held in the hosting runtime, never in Git.

Live public checkout defaults to disabled. A supervised Live purchase can be prepared for exactly one internal user through `PAYPAL_LIVE_SUPERVISED_USER_ID` without exposing checkout publicly. Do not set `PAYPAL_PUBLIC_CHECKOUT_ENABLED=true` as part of preparation.

## Paddle contract

Paddle was added after the PayPal state machine above. Current source (`app/paddle-server.ts`, `app/api/billing/paddle/*`, `db/paddle-billing.ts`) behaves as follows:

- Paddle is Live-only. The API base is hard-coded to `https://api.paddle.com`, and Paddle billing rows use environment `live`. There is no Paddle Sandbox configuration; Paddle and PayPal Live share the 1,000 Live founder allocation.
- Checkout readiness requires all four `PADDLE_*` values. The server creates the checkout transaction with exactly one item of `PADDLE_PRICE_ID` and `custom_data` containing either `spanishcue_user_id` or, for checkout before account creation, `spanishcue_claim_id`, plus the offer code.
- A payment counts only after the server fetches the transaction/subscription from the Paddle API and validates the configured price ID, quantity 1, amount `1500` USD, monthly interval with frequency 1, no trial, matching `custom_data`, and (for claims) transaction status `completed`.
- Webhooks are verified by HMAC-SHA256 over `ts:rawBody` from the `paddle-signature` header, with a 300-second timestamp tolerance and constant-time comparison, then de-duplicated by event ID in `payment_webhook_events`.
- Handled webhook events: `transaction.completed`, `subscription.created`, `subscription.updated`, `subscription.canceled`, `transaction.payment_failed`.
- `/api/billing/paddle/confirm` accepts a `txn_…` ID from a same-origin browser return but re-fetches and validates the transaction server-side. The browser value is a lookup key, not proof of payment.
- Account subscription management can cancel, pause and resume Paddle subscriptions through the server API.
- Known gap: current source has no handler for Paddle refunds, chargebacks or adjustments. The PayPal refund/reversal rule (step 7 above) has no Paddle equivalent yet.
- Diagnostics: Paddle API failures are logged with dynamic path segments, bearer tokens and claim cookies redacted (PR #54).

Configured plan validation requires one and only one regular cycle: `MONTH × 1`, unlimited cycles, USD 15.00, no trial and USD 0 setup fee. The owner validation endpoint reads the configured plan/webhook and rejects mismatches; it never creates duplicate PayPal resources.

## CTA contract for 5A

Home and landing files are not changed by this task. Their CTA may link to:

`/acceso?returnTo=<safe local path>`

`/acceso` is the sole checkout UI contract. It reports unconfigured, Sandbox test, supervised Live, unavailable founder capacity and retryable errors honestly. CTA code must not infer payment success or write access state.

## First-paid event contract for 5B

`billing_outbox_events` is the server-side source. Consumers select undelivered rows and mark `delivered_at` only after their own durable success.

| Field | Contract |
| --- | --- |
| `event_name` | `first_subscription_paid` exactly once; `subscription_renewed`, `subscription_refunded`, and `subscription_reversed` are distinct |
| `event_key` | Idempotent provider-payment-derived key |
| `environment` | `sandbox` or `live`; consumers must never count Sandbox as real revenue |
| `user_id` | Stable internal identity |
| `subscription_id` / `payment_id` | Local foreign keys for audit and reconciliation |
| `occurred_at` | Provider event/transaction time |

No browser callback, `localStorage`, `sessionStorage`, client analytics event or PayPal `ACTIVE` status represents a purchase.

## Checkout before account creation

- Anonymous checkout creates a provider-neutral `billing_purchase_claims` record. Only a SHA-256 verifier is stored in D1; its random secret stays in a Secure, HttpOnly, SameSite=Lax `__Host-spanishcue-claim-*` cookie. Providers receive only the public claim ID.
- Paddle's completed transaction and customer email are fetched via the server API. PayPal's completed sale and subscriber email come from signed webhooks or server-side subscription reconciliation. Exact Founder terms remain mandatory.
- No pending claim creates a `billing_subscriptions`, `billing_payments` or `access_grants` row. A verified Firebase account with the same normalized email binds the paid claim to the existing billing machinery. The binding is retryable and the first-paid event remains payment-derived and unique.
- A cookie alone, an approval callback, or a provider email supplied by JavaScript never grants access. Older account-bound subscriptions keep their existing verification and management paths.

## Provider references

- [PayPal Subscriptions API](https://developer.paypal.com/api/subscriptions/v1/)
- [PayPal webhook handling](https://developer.paypal.com/api/rest/webhooks/rest/)
- [Verify webhook signature](https://developer.paypal.com/api/webhooks/v1/verify-webhook-signature-post/)
- [PayPal request idempotency](https://developer.paypal.com/api/rest/reference/idempotency/)
- [PayPal webhook event names](https://developer.paypal.com/api/rest/webhooks/event-names/)

## Pase de un día (US$1) y año a US$88 — 2026-12-01

Owner order (2026-12-01). `app/day-pass.ts`, `db/day-pass.ts`, `app/promo-config.ts` (`DAY_PASS_*`, `ANNUAL_PASS_*`).

- **Pase de un día:** one-time Paddle non-catalog price of the PRO product (US$1, no billing cycle, no trial), created per transaction by the server. Checkout works without an account (purchase claim; the claim stores the transaction id in `provider_subscription_id`). Access is an `access_grants` row with `source = 'day_pass'`, `source_reference = txn_…`, `expires_at = billed_at + 24 h`. The grant expires on the server; `ENTITLED_GRANT_SQL` counts it only before `expires_at`. The pass grant never consumes a Founder allocation and creates no `billing_subscriptions` row.
- The Worker sends the pass end in the verified header `x-chespanish-day-pass-expires` (stripped from browser input); the countdown banner only displays it. During a pass, printing PRO content is blocked.
- **Año a US$88:** non-catalog yearly price (US$89/year) with a paid one-year trial at US$88. Only for a signed-in account with a day pass grant and no earlier `billing_subscriptions` row; the checkout records `spanishcue_from_pass`.
