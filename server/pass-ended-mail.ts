import { ANNUAL_PASS_CENTS, ANNUAL_PASS_THEN_CENTS, DAY_PASS_CENTS } from "../app/promo-config";
import { usd } from "../app/site-facts";

type MailEnvironment = { RESEND_API_KEY?: string };

export const PASS_ENDED_FROM = "Ale de SpanishCue <novedades@spanishcue.com>";
export const PASS_ENDED_URL = "https://spanishcue.com/pase/terminado?utm_source=resend&utm_medium=email&utm_campaign=pase_fin";
/** Minutes after the pass ends: the mail lands when /pase/terminado is already true. */
export const PASS_ENDED_DELAY_SECONDS = 10 * 60;

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, character =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!);

/**
 * The one mail after a day pass (2026-12-23, «más ventas por Paddle»): the pass buyer is the teacher closest to
 * paying, and the year at US$88 (the dollar of the pass discounted) was only offered on screen. Nobody got it
 * once they closed the tab, so the offer now also reaches their inbox when the 24 hours are over.
 */
export function passEndedMessage() {
  const year = usd(ANNUAL_PASS_CENTS, "es"), then = usd(ANNUAL_PASS_THEN_CENTS, "es");
  const monthly = usd(Math.floor(ANNUAL_PASS_CENTS / 12), "es");
  const cta = `Quedarme el año por ${year}`;
  const paragraphs = [
    "Hola:",
    "Tus 24 horas en SpanishCue terminaron. Gracias por probarlo.",
    `Si te sirvió para tus clases, puedes quedarte el año entero por ${year}: te descontamos el ${usd(DAY_PASS_CENTS, "es")} del pase. Son ${monthly} al mes, con 30 días de garantía, y cancelas cuando quieras. Después del primer año se renueva a ${then}.`,
    "Entra con el mismo email con el que pagaste el pase. La oferta es una sola vez por pase.",
  ];
  const text = [...paragraphs, `${cta}: ${PASS_ENDED_URL}`, "Ale\nSpanishCue"].join("\n\n");
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#f4f6fb;font-family:Arial,sans-serif;color:#14203d">
<div style="max-width:560px;margin:0 auto;padding:28px 18px"><div style="background:#fff;border-radius:14px;padding:26px 24px">
${paragraphs.map((line) => `<p style="font-size:15px;line-height:1.6;margin:0 0 14px">${escapeHtml(line)}</p>`).join("\n")}
<p style="margin:20px 0 0"><a href="${escapeHtml(PASS_ENDED_URL)}" style="display:inline-block;background:#f6c343;color:#06152f;text-decoration:none;padding:13px 22px;border-radius:10px;font-size:15px;font-weight:bold">${escapeHtml(cta)}</a></p>
<p style="font-size:15px;line-height:1.6;margin:20px 0 0">Ale<br>SpanishCue</p>
</div></div></body></html>`;
  return { subject: `Tu pase terminó: el año por ${year}, con el dólar descontado`, text, html };
}

/**
 * Schedules that mail for 10 minutes after the pass ends. Best effort: it never throws, so a mail problem can
 * never fail the webhook that grants the pass. The idempotency key (one per Paddle transaction) keeps webhook
 * retries from scheduling it twice.
 */
export async function schedulePassEndedMail(input: unknown, details: { transactionId: string; email: unknown; paidThrough: number }, fetcher: typeof fetch = fetch) {
  try {
    const env = (input && typeof input === "object" ? input : {}) as MailEnvironment;
    const apiKey = env.RESEND_API_KEY?.trim();
    const email = typeof details.email === "string" ? details.email.trim() : "";
    const now = Math.floor(Date.now() / 1000);
    if (!apiKey || !/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(email) || !/^txn_[a-z0-9]{26}$/.test(details.transactionId)) return false;
    // A replay of an old pass (already over by more than a day) mails nothing.
    if (!Number.isInteger(details.paidThrough) || details.paidThrough < now - 86400) return false;
    const sendAt = Math.max(details.paidThrough + PASS_ENDED_DELAY_SECONDS, now + 120);
    const message = passEndedMessage();
    const response = await fetcher("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json", "idempotency-key": `pase-fin/${details.transactionId}` },
      body: JSON.stringify({
        from: PASS_ENDED_FROM, to: [email], ...message, scheduled_at: new Date(sendAt * 1000).toISOString(),
        tags: [{ name: "category", value: "day_pass_ended" }],
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) console.warn("pass_ended_mail", { status: response.status });
    return response.ok;
  } catch {
    console.warn("pass_ended_mail", { status: 0 });
    return false;
  }
}
