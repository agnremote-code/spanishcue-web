-- «Balance 2026» (Ale, 2026-12-15): end-of-year feedback form for Ale's own students at /balance-2026,
-- read only by the owner at /admin/balance. Additive and retry-safe: one row per submission, keyed by the
-- browser's request key so a retried send never duplicates. No existing tables or data change.
CREATE TABLE IF NOT EXISTS student_year_reviews (
  id TEXT PRIMARY KEY NOT NULL,
  year INTEGER NOT NULL,
  student_name TEXT NOT NULL,
  student_email TEXT,
  payload TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS student_year_reviews_year_time ON student_year_reviews(year, created_at DESC);
