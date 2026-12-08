import { conversationQuestions } from "../../growth/conversation-questions";

export const dynamic = "force-dynamic";

/**
 * Embeddable conversation-question generator (plan SEO 2026-12-08, nivel 5 punto 19): a script-free page that
 * teachers frame on their site (the worker allows framing only under /embed/). «Otra pregunta» is a plain GET
 * form, the model answer a <details>. No cookies, no identity. Questions: app/growth/conversation-questions.ts.
 */
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
const esc = (text: string) => text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const askedLevel = (params.get("nivel") ?? "").toUpperCase();
  const level = (LEVELS as readonly string[]).includes(askedLevel) ? askedLevel : "A2";
  const pool = conversationQuestions.filter((q) => q.level === level);
  const day = Math.floor(Date.now() / 86_400_000);
  const asked = Number.parseInt(params.get("n") ?? "", 10);
  const index = ((Number.isFinite(asked) ? asked : day) % pool.length + pool.length) % pool.length;
  const question = pool[index];
  const next = (index + 7) % pool.length;
  const options = LEVELS.map((l) => `<option value="${l}"${l === level ? " selected" : ""}>${l}</option>`).join("");
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><link rel="canonical" href="https://spanishcue.com/material-ele/preguntas-para-tu-web"><title>Pregunta de conversación ${level} · SpanishCue</title><style>
*{box-sizing:border-box}body{margin:0;font:16px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#06152f;background:#f6f9ff}main{padding:16px}
form{display:flex;gap:8px;align-items:center;margin:0 0 12px;flex-wrap:wrap}select{font:inherit;padding:7px 10px;border:1px solid #c9d8ee;border-radius:10px;background:#fff}button{font:inherit;font-weight:700;border:0;border-radius:10px;padding:8px 14px;background:#087eff;color:#fff;cursor:pointer}
.card{background:#fff;border:1px solid #d7e4f5;border-radius:16px;padding:18px}.lv{display:inline-block;background:#06152f;color:#fff;font-weight:800;font-size:12px;border-radius:999px;padding:2px 10px;margin-bottom:8px}
h1{font-size:22px;margin:0 0 10px;line-height:1.3}details{margin-top:8px;color:#2b4466}summary{cursor:pointer;font-weight:700;color:#0759b8}.tip{font-size:13px;color:#4a5b78;margin:10px 0 0}
footer{margin-top:10px;font-size:13px}a{color:#0759b8;font-weight:700}
</style></head><body><main>
<form action="/embed/preguntas" method="get"><label>Nivel <select name="nivel">${options}</select></label><input type="hidden" name="n" value="${next}"><button type="submit">Otra pregunta</button></form>
<div class="card"><span class="lv">${level}</span><h1>${esc(question.es)}</h1>
<details><summary>Ver una respuesta modelo</summary><p>${esc(question.answerEs)}</p></details>
<p class="tip">Después de la respuesta, repregunta: «¿Por qué?» o «¿Y entonces qué pasó?».</p></div>
<footer><a href="https://spanishcue.com/material-ele/preguntas-para-tu-web" target="_blank" rel="nofollow noopener">Preguntas de conversación por SpanishCue</a></footer>
</main></body></html>`;
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=3600", "x-robots-tag": "noindex, follow" } });
}
