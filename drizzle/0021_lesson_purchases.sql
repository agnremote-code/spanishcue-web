-- «Clase suelta · US$4,90» (Ale, 2026-12-01, thread «Vender clases sueltas a US$4,90»: «Estado nuevo en
-- la base: compra de clase individual»). Additive and retry-safe: one row per paid Paddle transaction
-- for ONE class, permanent (no expiry). user_id stays NULL until an account with the payment email
-- opens the site; then it is bound. No existing table or row changes.
CREATE TABLE IF NOT EXISTS lesson_purchases (
  provider_transaction_id TEXT PRIMARY KEY CHECK (provider_transaction_id LIKE 'txn_%'),
  provider TEXT NOT NULL DEFAULT 'paddle',
  lesson_id INTEGER NOT NULL,
  email TEXT NOT NULL,
  user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  provider_customer_id TEXT,
  amount_cents INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'USD',
  status TEXT NOT NULL DEFAULT 'paid',
  paid_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS lesson_purchases_user ON lesson_purchases(user_id, lesson_id, status);
CREATE INDEX IF NOT EXISTS lesson_purchases_email ON lesson_purchases(email, lesson_id, status);
