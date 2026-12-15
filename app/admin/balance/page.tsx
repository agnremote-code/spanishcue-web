import { env } from 'cloudflare:workers';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { ownerFromHeaders, signedInFromHeaders } from '../../access-policy';
import { listReviews, type YearReview } from '../../balance-2026/review';
import { studentPlan, summarize, weakTopics, type Item } from '../../balance-2026/feedback';
import { sampleReviews } from '../../balance-2026/sample';
import { MOODS } from '../../balance-2026/questions';
import './style.css';

export const dynamic = 'force-dynamic';

const MIX_COLORS = ['#7c3aed', '#ec4899', '#f59e0b', '#14b8a6'];

function Line({ item }: { item: Item }) {
  const body = item.href ? <a href={item.href} target="_blank" rel="noopener">{item.text} ↗</a> : item.text;
  return <li className={`ab-item is-${item.tone ?? 'plain'}`}>{body}</li>;
}

function Bar({ value, max = 100, color }: { value: number; max?: number; color?: string }) {
  return <span className="ab-bar"><i style={{ width: `${Math.max(0, Math.min(100, value / max * 100))}%`, background: color }} /></span>;
}

export default async function AdminBalance({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const h = await headers();
  if (!signedInFromHeaders(h)) redirect('/ingresar?modo=entrar&returnTo=%2Fadmin%2Fbalance');
  if (!ownerFromHeaders(h)) redirect('/cuenta');
  const demo = (await searchParams).ejemplo === '1';
  // A DB error stays visible: it must never masquerade as «nobody answered».
  const stored = demo ? [] : await listReviews(env.DB);
  const reviews: { id: string; createdAt: number | null; review: YearReview }[] = demo
    ? sampleReviews.map((review, index) => ({ id: `sample-${index}`, createdAt: null, review }))
    : stored;
  const all = summarize(reviews.map(row => row.review));
  const moodEmoji = all.mood ? MOODS[Math.max(0, Math.round(all.mood) - 1)].emoji : '—';

  return <div className="ab">
    <header className="ab-head">
      <div>
        <Link href="/admin">← Administración</Link>
        <p className="ab-kicker">BALANCE 2026 · TUS ALUMNOS {demo && <em>EJEMPLO CON ALUMNOS FICTICIOS</em>}</p>
        <h1>Lo que tus alumnos te dijeron.</h1>
        <p className="ab-sub">Cada respuesta genera sola un plan para encarar las clases de ese alumno en 2027. Link para mandarles: <a href="/balance-2026" target="_blank" rel="noopener"><b>spanishcue.com/balance-2026</b></a> (gratis, sin cuenta).</p>
      </div>
      <div className="ab-actions">
        {demo ? <Link href="/admin/balance" className="ab-btn">Ver respuestas reales</Link> : <Link href="/admin/balance?ejemplo=1" className="ab-btn is-ghost">Ver un ejemplo</Link>}
        <a href="/balance-2026" target="_blank" rel="noopener" className="ab-btn">Abrir el formulario ↗</a>
      </div>
    </header>

    {!reviews.length ? <section className="ab-empty"><h2>Todavía no respondió nadie.</h2><p>Mandales el link <b>spanishcue.com/balance-2026</b> por Preply o WhatsApp. Mientras, mirá <Link href="/admin/balance?ejemplo=1">cómo se ve con 3 alumnos de ejemplo</Link>.</p></section> : <>
      <section className="ab-kpis">
        <div><b>{all.n}</b><span>respuestas</span></div>
        <div><b>{moodEmoji} {all.mood ?? '—'}</b><span>ánimo del año (1–5)</span></div>
        <div><b>{all.progress ?? '—'} %</b><span>progreso que sienten</span></div>
        <div><b>{all.recommend ?? '—'}/10</b><span>te recomendarían</span></div>
      </section>

      <section className="ab-panel is-plan">
        <h2>🚀 Tu plan general para 2027</h2>
        <ul>{all.plan.map((item, index) => <Line key={index} item={item} />)}</ul>
      </section>

      <div className="ab-grid">
        <section className="ab-panel">
          <h2>🎮 Tipos de clase</h2>
          <table className="ab-table"><thead><tr><th /><th>😍</th><th>👍</th><th>😐</th><th>Más</th><th>Menos</th></tr></thead>
            <tbody>{all.classes.map(row => <tr key={row.key}><td>{row.emoji} {row.label}</td><td>{row.counts.love || ''}</td><td>{row.counts.like || ''}</td><td>{row.counts.meh || ''}</td>
              <td className="is-more">{row.counts.more || ''}</td><td className="is-less">{row.counts.less || ''}</td></tr>)}</tbody></table>
        </section>
        <section className="ab-panel">
          <h2>🔧 Qué mejorar (según ellos)</h2>
          <ul className="ab-rows">{all.improve.filter(item => item.weight || item.counts.ok).map(item => <li key={item.key}>
            <span>{item.emoji} {item.label.es}</span><span className="ab-pills">{item.counts.key ? <em className="is-key">🔥 {item.counts.key}</em> : null}{item.counts.better ? <em className="is-better">🔧 {item.counts.better}</em> : null}{item.counts.ok ? <em className="is-ok">✨ {item.counts.ok}</em> : null}</span>
          </li>)}</ul>
        </section>
        <section className="ab-panel">
          <h2>📊 Habilidades (promedio)</h2>
          <ul className="ab-rows">{all.skills.map(skill => <li key={skill.key}><span>{skill.emoji} {skill.label.es}</span><Bar value={skill.avg ?? 0} /><b>{skill.avg} %</b></li>)}</ul>
        </section>
        <section className="ab-panel">
          <h2>🧩 Gramática que más cuesta</h2>
          <ul className="ab-rows">{all.grammar.slice(0, 12).map(row => <li key={row.topic.code}><a href={row.topic.path} target="_blank" rel="noopener">{row.topic.title} <small>{row.topic.level}</small></a><Bar value={row.avg} color={row.avg < 50 ? '#ef4444' : row.avg < 70 ? '#f59e0b' : '#10b981'} /><b>{row.avg} %</b></li>)}</ul>
          {!all.grammar.length && <p className="ab-muted">Nadie marcó temas todavía.</p>}
        </section>
        <section className="ab-panel">
          <h2>🎯 Objetivos</h2>
          <ul className="ab-rows">{all.goals.map(goal => <li key={goal.key}><span>{goal.emoji} {goal.label.es}</span><Bar value={goal.n} max={all.n} color="#7c3aed" /><b>{goal.n}</b></li>)}</ul>
        </section>
        <section className="ab-panel">
          <h2>🌟 Lo mejor del año</h2>
          <ul className="ab-rows">{all.highlights.map(item => <li key={item.key}><span>{item.emoji} {item.label.es}</span><Bar value={item.n} max={all.n} color="#ec4899" /><b>{item.n}</b></li>)}</ul>
        </section>
        <section className="ab-panel is-wide">
          <h2>🧭 Cómo prefieren aprender</h2>
          <div className="ab-styles">{all.styles.map(row => <div key={row.key}><p>{row.label.es}</p>{row.options.map(option => <span key={option.key} className={option.n ? 'is-on' : ''}>{option.label.es} <b>{option.n}</b></span>)}</div>)}</div>
        </section>
      </div>

      <h2 className="ab-students-title">👩‍🎓 Alumno por alumno</h2>
      <div className="ab-students">{reviews.map(({ id, createdAt, review }) => {
        const plan = studentPlan(review);
        const rated = weakTopics(review);
        return <details key={id} className="ab-student">
          <summary>
            <span className="ab-avatar">{review.name.slice(0, 1).toUpperCase()}</span>
            <span className="ab-who"><b>{review.name}</b><small>{plan.headline.split(': ').slice(1).join(': ')}</small></span>
            {plan.alerts.some(alert => alert.tone === 'alert') && <span className="ab-flag">Atención</span>}
            <span className="ab-date">{createdAt ? new Date(createdAt * 1000).toLocaleDateString('es', { day: 'numeric', month: 'short', timeZone: 'UTC' }) : 'ejemplo'}</span>
          </summary>
          <div className="ab-student-body">
            {plan.alerts.length > 0 && <ul className="ab-alerts">{plan.alerts.map((item, index) => <Line key={index} item={item} />)}</ul>}
            {plan.mix.length > 0 && <div className="ab-mix"><p>Mezcla sugerida para cada clase</p><div className="ab-mix-bar">{plan.mix.map((part, index) =>
              <span key={part.key} style={{ width: `${part.share}%`, background: MIX_COLORS[index] }}>{part.emoji} {part.label} {part.share} %</span>)}</div></div>}
            {plan.firstClass && <p className="ab-first">⭐ {plan.firstClass.href ? <a href={plan.firstClass.href} target="_blank" rel="noopener">{plan.firstClass.text} ↗</a> : plan.firstClass.text}</p>}
            <div className="ab-sections">{plan.sections.map(section => <section key={section.title}><h3>{section.icon} {section.title}</h3><ul>{section.items.map((item, index) => <Line key={index} item={item} />)}</ul></section>)}</div>
            {rated.length > 0 && <details className="ab-raw"><summary>Todos sus temas de gramática ({rated.length})</summary><ul>{rated.map(row => <li key={row.topic.code}>
              <a href={row.topic.path} target="_blank" rel="noopener">{row.topic.level} · {row.topic.title}</a><Bar value={row.score} color={row.score < 50 ? '#ef4444' : row.score < 70 ? '#f59e0b' : '#10b981'} /><b>{row.score} %</b></li>)}</ul></details>}
            {review.email && <p className="ab-muted">Email: <a href={`mailto:${encodeURIComponent(review.email)}`}>{review.email}</a></p>}
          </div>
        </details>;
      })}</div>
    </>}
  </div>;
}
