import { env } from 'cloudflare:workers';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { ownerFromHeaders, signedInFromHeaders } from '../../access-policy';
import { FUNNEL_EVENTS, funnelSummary } from '../../../db/funnel-events';
import '../reportes/style.css';

export const dynamic = 'force-dynamic';

const NAMES: Record<string, string> = {
  conjugation_to_lesson: 'Del conjugador a una clase',
  teacher_lead: 'Email de profesor captado',
  widget_copy: 'Código del widget copiado',
  day_pass_purchase: 'Pase de 24 horas comprado',
  pro_subscription: 'Suscripción PRO nueva',
};
const RANGES = [{ days: 1, label: 'Hoy' }, { days: 7, label: '7 días' }, { days: 30, label: '30 días' }, { days: 3650, label: 'Todo' }];
const cell = { padding: '8px 6px', borderTop: '1px solid #d7e1da' } as const;

/** Server-only page: the range is computed per request. */
function secondsAgo(span: number) { return Math.floor(Date.now() / 1000) - span; }

function when(seconds: number | null | undefined) {
  if (!seconds) return '';
  return new Date(seconds * 1000).toLocaleString('es-AR', { timeZone: 'America/Argentina/Buenos_Aires', dateStyle: 'short', timeStyle: 'short' });
}

/** Owner-only funnel panel: the five events, per A/B variant, with the first data point of each. */
export default async function FunnelAdminPage({ searchParams }: { searchParams: Promise<{ dias?: string }> }) {
  const h = await headers();
  if (!signedInFromHeaders(h)) redirect('/ingresar?modo=entrar&returnTo=%2Fadmin%2Fembudo');
  if (!ownerFromHeaders(h)) redirect('/cuenta');
  const wanted = (await searchParams).dias;
  const days = RANGES.find(range => String(range.days) === wanted)?.days ?? 7;
  const since = secondsAgo(days * 86400);
  let data: Awaited<ReturnType<typeof funnelSummary>> | null = null;
  try { data = await funnelSummary(env.DB, since); } catch { data = null; }
  return <main className="reports-admin">
    <Link href="/admin">← Administración</Link>
    <p>SOLO TÚ · EMBUDO</p>
    <h1>Embudo del conjugador</h1>
    <p>{RANGES.map(range => <span key={range.days}>{range.days === days ? <strong>{range.label}</strong> : <Link href={`/admin/embudo?dias=${range.days}`}>{range.label}</Link>}{' · '}</span>)}</p>
    {!data ? <p>Los datos no están disponibles ahora.</p> : <>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 15 }}>
        <thead><tr style={{ textAlign: 'left' }}><th>Evento</th><th>En el período</th><th>Total histórico</th><th>Primer dato</th></tr></thead>
        <tbody>{FUNNEL_EVENTS.map(event => {
          const total = data.rows.filter(row => row.event === event).reduce((sum, row) => sum + Number(row.total), 0);
          const first = data.firsts.find(row => row.event === event);
          return <tr key={event}><td style={cell}><strong>{NAMES[event]}</strong><br /><code>{event}</code></td><td style={cell}>{total}</td><td style={cell}>{first?.total ?? 0}</td><td style={cell}>{when(first?.first_at)}</td></tr>;
        })}</tbody>
      </table>
      <h2>Por variante del bloque</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 15 }}>
        <thead><tr style={{ textAlign: 'left' }}><th>Evento</th><th>Variante</th><th>Cantidad</th><th>Último</th></tr></thead>
        <tbody>{data.rows.map(row => <tr key={`${row.event}-${row.variant}`}><td style={cell}>{NAMES[row.event] ?? row.event}</td><td style={cell}>{row.variant ?? '—'}</td><td style={cell}>{row.total}</td><td style={cell}>{when(row.last_at)}</td></tr>)}</tbody>
      </table>
      <h2>Por página y familia verbal</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 15 }}>
        <thead><tr style={{ textAlign: 'left' }}><th>Evento</th><th>Página</th><th>Familia</th><th>Cantidad</th></tr></thead>
        <tbody>{data.pages.map((row, index) => <tr key={index}><td style={cell}>{NAMES[row.event] ?? row.event}</td><td style={{ ...cell, overflowWrap: 'anywhere' }}>{row.source_page ?? '—'}</td><td style={cell}>{row.verb_family ?? '—'}</td><td style={cell}>{row.total}</td></tr>)}</tbody>
      </table>
      <p style={{ fontSize: 13 }}>Conteos anónimos: sin email, cuenta ni IP. Los pagos se cuentan solo cuando Paddle o PayPal los confirman.</p>
    </>}
  </main>;
}
