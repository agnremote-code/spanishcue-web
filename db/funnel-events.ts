/**
 * Funnel events (Ale, 2026-12-01): five anonymous counts that say whether conjugator traffic ever pays.
 * Nothing here identifies a person: no user id, email, IP or cookie, only the page, the block variant,
 * the verb family and, for payments, the provider transaction id (unique per event).
 */
export const FUNNEL_EVENTS = ["conjugation_to_lesson", "teacher_lead", "widget_copy", "day_pass_purchase", "pro_subscription"] as const;
export type FunnelEvent = (typeof FUNNEL_EVENTS)[number];
/** The only events a browser may report; payments are written by the verified billing webhooks. */
export const CLIENT_FUNNEL_EVENTS: readonly FunnelEvent[] = ["conjugation_to_lesson", "widget_copy"];

export type FunnelInput = {
  event: FunnelEvent;
  sourcePage?: string | null;
  variant?: string | null;
  verbFamily?: string | null;
  transactionId?: string | null;
  at?: number;
};

const label = (value: unknown, max = 60) => typeof value === "string" && /^[a-z0-9][a-z0-9_.:-]*$/i.test(value.trim()) ? value.trim().slice(0, max) : null;
/** Same-site path only, without query or fragment, so a URL never carries personal data into the table. */
export function funnelPath(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const path = value.trim().split(/[?#]/)[0];
  return /^\/[\p{L}\p{N}/_.-]{0,159}$/u.test(path) && !path.startsWith("//") ? path : null;
}

/** Validates what a browser sent; returns null for anything outside the client allow-list. */
export function clientFunnelInput(body: unknown): FunnelInput | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const value = body as Record<string, unknown>;
  const event = CLIENT_FUNNEL_EVENTS.find((name) => name === value.event);
  if (!event) return null;
  return { event, sourcePage: funnelPath(value.source_page), variant: label(value.variant, 24), verbFamily: label(value.verb_family) };
}

/** Best effort: a failed count never breaks a page, a signup or a payment webhook. */
export async function recordFunnelEvent(db: D1Database, input: FunnelInput): Promise<boolean> {
  try {
    if (!FUNNEL_EVENTS.includes(input.event)) return false;
    await db.prepare(
      `INSERT INTO funnel_events (event, source_page, variant, verb_family, transaction_id, created_at)
       VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING`,
    ).bind(input.event, funnelPath(input.sourcePage), label(input.variant, 24), label(input.verbFamily),
      label(input.transactionId, 80), input.at ?? Math.floor(Date.now() / 1000)).run();
    return true;
  } catch {
    return false;
  }
}

/**
 * Paid events keep the variant that brought the buyer when checkout carried it (utm_content / utm_campaign).
 * Without a conjugator variant, the channel is kept as «src:<utm_source>» (e.g. src:chatgpt.com) so
 * /admin/embudo can count sales per channel even when the buyer refused analytics cookies (2026-12-08).
 */
export function paidFunnelContext(attribution: { utm_campaign?: string; utm_content?: string; utm_source?: string } | null | undefined) {
  const campaign = attribution?.utm_campaign ?? "";
  const source = (attribution?.utm_source ?? "").toLowerCase();
  const channel = /^[a-z0-9][a-z0-9.-]{0,19}$/.test(source) ? `src:${source}` : null;
  return {
    sourcePage: null,
    variant: attribution?.utm_content ?? (campaign.startsWith("conjugador") ? campaign : channel),
    verbFamily: null,
  };
}

export type FunnelRow = { event: string; variant: string | null; source_page: string | null; verb_family: string | null; total: number; last_at: number };

/** Panel data: counts per event and variant since a given time, plus the first data point of each event. */
export async function funnelSummary(db: D1Database, since: number) {
  const rows = (await db.prepare(
    `SELECT event, variant, NULL AS source_page, NULL AS verb_family, COUNT(*) AS total, MAX(created_at) AS last_at
     FROM funnel_events WHERE created_at >= ? GROUP BY event, variant ORDER BY event, total DESC`,
  ).bind(since).all<FunnelRow>()).results;
  const firsts = (await db.prepare(
    `SELECT event, MIN(created_at) AS first_at, COUNT(*) AS total FROM funnel_events GROUP BY event`,
  ).all<{ event: string; first_at: number; total: number }>()).results;
  const pages = (await db.prepare(
    `SELECT event, source_page, verb_family, COUNT(*) AS total FROM funnel_events WHERE created_at >= ?
     GROUP BY event, source_page, verb_family ORDER BY total DESC LIMIT 40`,
  ).bind(since).all<{ event: string; source_page: string | null; verb_family: string | null; total: number }>()).results;
  return { rows, firsts, pages };
}
