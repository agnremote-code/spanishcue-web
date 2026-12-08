-- Additive, retry-safe storage for «Trae a un colega» (Ale, 2026-12-08): the colleague who invited a
-- teacher earns 30 % of that teacher's first payment in cash, paid by PayPal by the owner after 30 days.
-- One commission per referral; the colleague's PayPal email. No existing tables or data change.
CREATE TABLE IF NOT EXISTS referral_commissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  referral_id INTEGER NOT NULL UNIQUE,
  referrer_user_id TEXT NOT NULL,
  referred_user_id TEXT NOT NULL,
  payment_cents INTEGER NOT NULL,
  commission_cents INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','paid','void')),
  payable_at INTEGER NOT NULL,
  paid_at INTEGER,
  paypal_reference TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS referral_commissions_referrer ON referral_commissions(referrer_user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS referral_commissions_status ON referral_commissions(status, payable_at);
CREATE TABLE IF NOT EXISTS referral_payout_accounts (
  user_id TEXT PRIMARY KEY NOT NULL,
  paypal_email TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);
