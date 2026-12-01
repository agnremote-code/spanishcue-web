/** Browser side of the funnel counts (db/funnel-events.ts). Anonymous, first-party, no cookie. */
export type ClientFunnelEvent = "conjugation_to_lesson" | "widget_copy";

export function sendFunnelEvent(event: ClientFunnelEvent, props: { variant?: string; verb_family?: string; source_page?: string } = {}) {
  if (typeof window === "undefined") return;
  const body = JSON.stringify({ event, source_page: props.source_page ?? window.location.pathname, variant: props.variant, verb_family: props.verb_family });
  try {
    if (navigator.sendBeacon?.("/api/funnel", new Blob([body], { type: "application/json" }))) return;
  } catch {}
  try { void fetch("/api/funnel", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }); } catch {}
}
