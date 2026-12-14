#!/usr/bin/env node
/**
 * Builds the HTML of the CC BY downloads (plan SEO 2026-12-08, nivel 5) from the site's own data:
 * 35 conversation activities (app/material-ele/actividades.ts) and 200 conversation questions
 * (app/growth/conversation-questions.ts + /material-ele/preguntas). PDFs: headless Chrome --print-to-pdf.
 * node scripts/descargas/build-recursos.mjs <outDir>
 */
import { build } from "esbuild";
import { writeFileSync } from "node:fs";
const out = process.argv[2] || ".";
const r = await build({ stdin: { contents: 'export * as Q from "./app/growth/conversation-questions.ts"; export * as A from "./app/material-ele/actividades.ts";', resolveDir: process.cwd() }, bundle: true, write: false, format: "esm", platform: "node", loader: { ".json": "json" } });
const m = await import(`data:text/javascript;base64,${Buffer.from(r.outputFiles[0].text).toString("base64")}`);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const text = (a) => a.activity.goal + " " + a.activity.name;
const isWriting = (a) => /puntua|coma|escrib|redact|ortogra|tilde|acent|informe|editor|es decir/i.test(text(a));
const isConv = (a) => /conversa|habla|opini|debat|cuent|pregunt|negoci|entrevista|discut|argument|narr|describ|compar|propon|explic|convenc|reaccion/i.test(text(a));
const groups = [["A1", ["A1", "A1–A2", "A1–B1", "A1–C1", "A1–C2"]], ["A2", ["A2", "A2–B1", "A2–B2", "A2–C1"]], ["B1", ["B1", "B1–B2", "B1–C1"]], ["B2", ["B2", "B2–C1", "B1–C1"]], ["C1–C2", ["C1", "C2", "B2–C1", "A2–C1", "A1–C2", "A1–C1"]]];
const used = new Set();
const picked = groups.map(([label, levels]) => {
  const pool = m.A.actividadPages.filter((a) => levels.includes(a.level) && !used.has(a.slug) && !isWriting(a));
  pool.sort((a, b) => isConv(b) - isConv(a) || levels.indexOf(a.level) - levels.indexOf(b.level));
  const take = pool.slice(0, 7);
  take.forEach((a) => used.add(a.slug));
  return [label, take];
});
const css = `*{box-sizing:border-box}body{font-family:Inter,Arial,sans-serif;color:#06152F;margin:0;padding:28px 34px;font-size:11.5pt;line-height:1.4}h1{font-size:26pt;margin:0 0 4px}h1 span{color:#087EFF}h2{font-size:16pt;margin:22px 0 8px;border-bottom:3px solid #087EFF;padding-bottom:4px;page-break-after:avoid}h3{font-size:12.5pt;margin:12px 0 2px}.act{page-break-inside:avoid;border:1px solid #d6e4f5;border-radius:10px;padding:10px 14px;margin:8px 0}.meta{color:#087EFF;font-weight:700;font-size:10pt}ol{margin:4px 0 4px 18px;padding:0}p{margin:4px 0}.lic{font-size:9.5pt;color:#2b4466;border-top:1px solid #d6e4f5;margin-top:24px;padding-top:8px}.intro{color:#2b4466}.q{columns:2;column-gap:26px}.q li{margin:0 0 5px;break-inside:avoid}`;
const lic = `<p class="lic">© SpanishCue · Licencia Creative Commons BY 4.0 (https://creativecommons.org/licenses/by/4.0/deed.es): puedes copiar, adaptar y compartir este material, también con fines comerciales, citando «SpanishCue · spanishcue.com». Más material: spanishcue.com/descargas</p>`;
let n = 0;
const minutes = picked.flatMap(([, list]) => list.map((a) => a.activity.minutes));
const actsHtml = picked.map(([label, list]) => `<h2>Nivel ${label}</h2>` + list.map((a) => { n++; const x = a.activity; return `<div class="act"><h3>${n}. ${esc(x.name)}</h3><p class="meta">${esc(a.level)} · ${x.minutes} min · ${esc(x.goal)}</p><ol>${x.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>${x.model ? `<p><b>Frase modelo:</b> ${esc(x.model)}</p>` : ""}${x.correction ? `<p><b>Corrección:</b> ${esc(x.correction)}</p>` : ""}${x.online ? `<p><b>Online:</b> ${esc(x.online)}</p>` : ""}</div>`; }).join("")).join("");
writeFileSync(`${out}/35-actividades.html`, `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>35 actividades de conversación por nivel</title><style>${css}</style></head><body><h1>35 actividades de conversación <span>por nivel</span></h1><p class="intro">Siete actividades por nivel, de A1 a C2, con pasos, frase modelo, cómo corregir y cómo hacerla online. Cada una dura entre ${Math.min(...minutes)} y ${Math.max(...minutes)} minutos.</p>${actsHtml}${lic}</body></html>`);
const byLevel = {}; const seen = new Set();
for (const q of m.Q.conversationQuestions) { if (seen.has(q.es)) continue; seen.add(q.es); (byLevel[q.level] ||= []).push(q.es); }
for (const p of m.A.preguntasPages) for (const q of p.set.items) { if (seen.has(q)) continue; seen.add(q); (byLevel[p.level] ||= []).push(q); }
const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];
let total = levels.reduce((s, l) => s + (byLevel[l]?.length || 0), 0);
while (total > 200) { const l = levels.reduce((a, b) => (byLevel[a].length >= byLevel[b].length ? a : b)); byLevel[l].pop(); total--; }
let k = 0;
const qHtml = levels.map((l) => `<h2>Nivel ${l} · ${byLevel[l].length} preguntas</h2><ol class="q" start="${k + 1}">${byLevel[l].map((q) => { k++; return `<li>${esc(q)}</li>`; }).join("")}</ol>`).join("");
writeFileSync(`${out}/200-preguntas.html`, `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Banco de 200 preguntas de conversación A1–C2</title><style>${css}</style></head><body><h1>Banco de 200 preguntas de conversación <span>A1–C2</span></h1><p class="intro">Preguntas abiertas para empezar o cerrar una clase de español, ordenadas por nivel. Truco: después de cada respuesta, repregunta con «¿por qué?» o «¿y entonces qué pasó?».</p>${qHtml}${lic}</body></html>`);
console.log(JSON.stringify({ activities: n, minutes: [Math.min(...minutes), Math.max(...minutes)], questions: k, picked: picked.map(([l, list]) => [l, list.map((a) => a.activity.name)]) }));
