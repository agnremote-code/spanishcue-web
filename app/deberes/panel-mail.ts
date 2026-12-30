import { NEWSLETTER_FROM, type Fetcher, type NewsletterEnvironment } from "../newsletter/server";
import { PANEL_LINK_SECONDS, PANEL_PATH, panelToken } from "./guest-panel";
import { homeworkMessage } from "./message";

type PanelMail = { email: string; unsubscribeToken: string; ownerId: string; trial: string | null; alias: string | null; level: string; link: string };
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

/** The one mail a panel sends, when it is created: the student's link again, and the way back to the panel on any device. */
export async function panelEmail(origin: string, secret: string | undefined, mail: PanelMail, nowSeconds: number) {
  const token = await panelToken(secret, mail.ownerId, nowSeconds + PANEL_LINK_SECONDS);
  if (!token) return null;
  const level = mail.level.toUpperCase();
  const who = mail.alias ?? `tu alumno de ${level}`;
  const panel = `${origin}/api/prueba/abrir?p=${token}${mail.trial ? `&c=${mail.trial}` : ""}&returnTo=${encodeURIComponent(PANEL_PATH)}&utm_source=email&utm_medium=email&utm_campaign=deberes_panel`;
  const leave = `${origin}/api/newsletter/baja?t=${mail.unsubscribeToken}`;
  const subject = `Los deberes de ${who} y tu panel`;
  const message = homeworkMessage(mail.alias, mail.link);
  const days = Math.round(PANEL_LINK_SECONDS / 86400);
  const text = [
    "Hola:", "",
    `Ya están listos los deberes de ${who} (${level}). Si todavía no se los mandaste, copia este mensaje:`, "",
    message, "",
    `Para ver si empezó y qué errores tuvo: ${panel}`, "",
    `Ese enlace es solo tuyo y funciona ${days} días en cualquier dispositivo: no lo reenvíes. Si no creaste estos deberes, ignora este email.`, "",
    "Ale", "SpanishCue", "", `Darte de baja de estos emails: ${leave}`,
  ].join("\n");
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#f5f7fb;font-family:Arial,Helvetica,sans-serif;color:#17233b">
<div style="max-width:560px;margin:0 auto;padding:28px 20px">
<p style="font-size:13px;color:#2457c5;font-weight:bold;letter-spacing:.04em;margin:0 0 18px">SPANISHCUE</p>
<div style="background:#fff;border-radius:14px;padding:28px 26px;border:1px solid #e3e8f2">
<p style="font-size:16px;margin:0 0 14px">Hola:</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 14px">Ya están listos los deberes de <strong>${escapeHtml(who)}</strong> (${level}). Si todavía no se los mandaste, copia este mensaje:</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 20px;padding:14px 16px;background:#f3f7fc;border-radius:10px;overflow-wrap:anywhere">${escapeHtml(message)}</p>
<p style="margin:0 0 16px"><a href="${escapeHtml(panel)}" style="display:inline-block;background:#f6c343;color:#06152f;text-decoration:none;padding:13px 22px;border-radius:10px;font-size:15px;font-weight:bold">Ver si empezó y qué errores tuvo</a></p>
<p style="font-size:13px;line-height:1.6;margin:0;color:#4a5875">Ese botón es solo tuyo y funciona ${days} días en cualquier dispositivo: no lo reenvíes. Si no creaste estos deberes, ignora este email.</p>
<p style="font-size:15px;line-height:1.6;margin:18px 0 0">Ale<br>SpanishCue</p>
</div>
<p style="font-size:12px;color:#7a869e;margin:18px 0 0;text-align:center"><a href="${escapeHtml(leave)}" style="color:#7a869e">Darme de baja</a></p>
</div></body></html>`;
  return { subject, text, html, leave };
}

export async function sendPanelMail(env: NewsletterEnvironment, fetcher: Fetcher, origin: string, mail: PanelMail, nowSeconds: number): Promise<boolean> {
  const key = env.RESEND_API_KEY?.trim();
  const body = key ? await panelEmail(origin, env.AUTOESTUDIO_SHARE_SECRET, mail, nowSeconds) : null;
  if (!key || !body) return false;
  const answer = await fetcher("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({ from: NEWSLETTER_FROM, to: [mail.email], subject: body.subject, html: body.html, text: body.text,
      headers: { "List-Unsubscribe": `<${body.leave}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" }, tags: [{ name: "category", value: "homework_panel" }] }),
    signal: AbortSignal.timeout(8000),
  });
  if (!answer.ok) console.warn("homework_panel_mail", { status: answer.status });
  return answer.ok;
}
