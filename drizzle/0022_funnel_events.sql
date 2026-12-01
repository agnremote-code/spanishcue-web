-- Funnel events (Ale, 2026-12-01, «Fase 2: cinco eventos del embudo… Usá lo que ya tiene el repo (D1/analytics),
-- nada de servicios pagos»). Additive and retry-safe. Anonymous counts only: no user id, email, IP or cookie.
-- A paid event carries the provider transaction id once (unique), so webhook retries never double count.
CREATE TABLE IF NOT EXISTS funnel_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event TEXT NOT NULL CHECK (event IN ('conjugation_to_lesson','teacher_lead','widget_copy','day_pass_purchase','pro_subscription')),
  source_page TEXT,
  variant TEXT,
  verb_family TEXT,
  transaction_id TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS funnel_events_event_time ON funnel_events(event, created_at);
CREATE UNIQUE INDEX IF NOT EXISTS funnel_events_transaction ON funnel_events(event, transaction_id) WHERE transaction_id IS NOT NULL;
