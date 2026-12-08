import { env } from "cloudflare:workers";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ownerFromHeaders, signedInFromHeaders } from "../../access-policy";
import { commissionsForOwner, type CommissionRow } from "../../../db/referrals";
import { usd } from "../../site-facts";
import CommissionActions from "./CommissionActions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Referidos: comisiones | SpanishCue", robots: { index: false, follow: false } };

const nowSeconds = () => Math.floor(Date.now() / 1000);
const day = (seconds: number) => new Date(seconds * 1000).toISOString().slice(0, 10);

export default async function Page() {
  const h = await headers();
  if (!signedInFromHeaders(h)) redirect("/ingresar?modo=entrar&returnTo=%2Fadmin%2Freferidos");
  if (!ownerFromHeaders(h)) redirect("/cuenta");
  let rows: CommissionRow[] = [];
  let ready = true;
  try { rows = await commissionsForOwner(env.DB); } catch { ready = false; }
  const now = nowSeconds();
  const due = rows.filter((row) => row.status === "pending" && row.payableAt <= now);
  return <main style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 16px", fontFamily: "Inter, system-ui, sans-serif" }}>
    <Link href="/admin">← Administración</Link>
    <p>SPANISHCUE · SOLO PROPIETARIO</p>
    <h1>Trae a un colega: comisiones</h1>
    <p>El 30 % del primer pago de cada colega invitado, en efectivo. Se paga por PayPal a los 30 días del pago, si no hubo reembolso ni contracargo. Esta página no envía dinero: paga desde PayPal y después marca la comisión como pagada con la referencia.</p>
    {!ready ? <p role="status">Las tablas de comisiones todavía no están en la base. Se crean en el próximo deploy.</p> : <>
      <p><b>Para pagar hoy:</b> {due.length} · {usd(due.reduce((sum, row) => sum + row.commissionCents, 0), "es")}</p>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
        <thead><tr><th align="left">Colega (cobra)</th><th align="left">PayPal</th><th align="left">Invitado</th><th align="right">Pagó</th><th align="right">Comisión</th><th align="left">Pagable desde</th><th align="left">Estado</th></tr></thead>
        <tbody>{rows.map((row) => <tr key={row.id} style={{ borderTop: "1px solid #ddd" }}>
          <td>{row.referrerEmail ?? row.referrerUserId}</td>
          <td>{row.paypalEmail ?? <i>sin email</i>}</td>
          <td>{row.referredEmail ?? "—"}</td>
          <td align="right">{usd(row.paymentCents, "es")}</td>
          <td align="right"><b>{usd(row.commissionCents, "es")}</b></td>
          <td>{day(row.payableAt)}</td>
          <td>{row.status === "pending" ? <CommissionActions id={row.id} /> : row.status === "paid" ? `Pagada ${row.paidAt ? day(row.paidAt) : ""} · ${row.paypalReference ?? ""}` : "Anulada"}</td>
        </tr>)}</tbody>
      </table>
      {rows.length === 0 && <p>Todavía no hay comisiones.</p>}
    </>}
  </main>;
}
