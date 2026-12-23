import type { Block, ChoiceItem, LiveLesson } from "./grammar-classroom/live/types";
import { optionOrders } from "./grammar-classroom/live/order";

/**
 * Printable copy of a purchased class (Ale's phase 4, 2026-12-01). The server renders plain HTML from
 * the class data and the browser saves it as PDF («Guardar como PDF»), so no PDF library enters the
 * Worker bundle and nothing is pre-generated. Every page carries a small corner mark with the
 * buyer's email and the date. The class on screen stays without any visible mark.
 */
const esc = (value: unknown) => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));
const inline = (value: string) => esc(value)
  .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
  .replace(/\[\[([^|\]]+)(?:\|[a-z]+)?\]\]/g, "<mark>$1</mark>");
const letters = "abcdefgh";

type Key = string[];

function choiceItems(items: ChoiceItem[], key: Key) {
  // Same order as the class on screen.
  const orders = optionOrders(items.map(item => ({ text: item.prompt, options: item.options, answer: item.answer })));
  return `<ol class="items">${items.map((item, n) => {
    key.push(`${inline(item.prompt)} → ${inline(item.options[item.answer] ?? "")}`);
    return `<li>${item.context ? `<small>${inline(item.context)}</small><br>` : ""}${inline(item.prompt)}<div class="opts">${orders[n].map((o, i) => `<span>${letters[i]}) ${inline(item.options[o])}</span>`).join("")}</div></li>`;
  }).join("")}</ol>`;
}

function block(b: Block, key: Key): string {
  switch (b.kind) {
    case "lead": return `<p class="lead">${inline(b.text)}</p>`;
    case "guide": return b.text.teacher || b.text.both ? `<p class="guide">${inline(b.text.teacher || b.text.both || "")}</p>` : "";
    case "teacher": return `<p class="guide">${inline(b.text)}</p>`;
    case "concept": return `<section class="box"><h4>${inline(b.label)}</h4><p><i>${inline(b.question)}</i></p><p class="formula">${b.formula.map(inline).join("<br>")}</p><p>${inline(b.meaning)}</p><ul>${b.examples.map(e => `<li>${inline(e.es)}</li>`).join("")}</ul>${b.note ? `<p><small>${inline(b.note)}</small></p>` : ""}</section>`;
    case "compare": return `<section class="box"><h4>${inline(b.title)}</h4><table><tr>${b.columns.map(c => `<th>${inline(c.label)}</th>`).join("")}</tr><tr>${b.columns.map(c => `<td>${inline(c.sentence)}<br><small>${inline(c.idea)}</small></td>`).join("")}</tr></table></section>`;
    case "tip": return `<p class="tip"><b>${esc(b.icon)} ${inline(b.title)}.</b> ${inline(b.text)}</p>`;
    case "table": return `<section>${b.title ? `<h4>${inline(b.title)}</h4>` : ""}<table><tr>${b.head.map(h => `<th>${inline(h)}</th>`).join("")}</tr>${b.rows.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</table>${b.note ? `<p><small>${inline(b.note)}</small></p>` : ""}</section>`;
    case "mistakes": return `<section class="box"><h4>${inline(b.title)}</h4><ul>${b.items.map(m => `<li><s>${inline(m.wrong)}</s> → <b>${inline(m.right)}</b> <small>${inline(m.why)}</small></li>`).join("")}</ul></section>`;
    case "explore": return `<section><h4>${inline(b.title)}</h4><p><small>${inline(b.setting)}</small></p>${b.lines.map(l => `<p><b>${esc(l.who)}:</b> ${inline(l.text)}</p>`).join("")}</section>`;
    case "choice": return `<section>${b.title ? `<h4>${inline(b.title)}</h4>` : ""}${choiceItems(b.items, key)}</section>`;
    case "classify": {
      key.push(...b.items.map(i => `${inline(i.text)} → ${inline(b.categories.find(c => c.id === i.answer)?.label ?? i.answer)}`));
      return `<section>${b.title ? `<h4>${inline(b.title)}</h4>` : ""}<p>Clasifica: ${b.categories.map(c => `<b>${inline(c.label)}</b>`).join(" · ")}</p><ol class="items">${b.items.map(i => `<li>${inline(i.text)} ______</li>`).join("")}</ol></section>`;
    }
    case "fix": {
      key.push(...b.items.map(i => `${inline(i.sentence)} → ${i.ok ? "correcta" : inline(i.options?.[i.answer ?? 0] ?? "")}`));
      return `<section>${b.title ? `<h4>${inline(b.title)}</h4>` : ""}<p>¿Está bien? Si no, corrígela.</p><ol class="items">${b.items.map(i => `<li>${inline(i.sentence)}</li>`).join("")}</ol></section>`;
    }
    case "chat-fill": return `<section>${b.title ? `<h4>${inline(b.title)}</h4>` : ""}${b.lines.map(l => {
      if (l.options && typeof l.answer === "number") key.push(`${inline(l.text)} → ${inline(l.options[l.answer])}`);
      return `<p><b>${esc(l.who)}:</b> ${inline(l.text)}${l.options ? ` <small>(${l.options.map(inline).join(" / ")})</small>` : ""}</p>`;
    }).join("")}</section>`;
    case "build": {
      key.push(...b.items.map(i => inline(i.accept[0] ?? "")));
      return `<section>${b.title ? `<h4>${inline(b.title)}</h4>` : ""}<p>Ordena las palabras.</p><ol class="items">${b.items.map(i => `<li>${i.tiles.map(inline).join(" / ")}</li>`).join("")}</ol></section>`;
    }
    case "machine": return `<section>${b.title ? `<h4>${inline(b.title)}</h4>` : ""}<ol class="items">${b.items.map(i => `<li>${inline(i.goal)}</li>`).join("")}</ol></section>`;
    case "rewrite": {
      key.push(...b.items.map(i => `${inline(i.prompt)} → ${inline(i.accept[0] ?? "")}`));
      return `<section>${b.title ? `<h4>${inline(b.title)}</h4>` : ""}<ol class="items">${b.items.map(i => `<li>${inline(i.prompt)} <small>(${inline(i.instruction)})</small><br>__________________________________________</li>`).join("")}</ol></section>`;
    }
    case "listen": return `<section><h4>${inline(b.title)}</h4><p>${inline(b.before)}</p><p class="guide">Transcripción: ${inline(b.transcript)}</p>${choiceItems([b.gist, ...b.details], key)}</section>`;
    case "talk": return `<section><h4>Conversación</h4><ol>${b.cards.map(c => `<li><b>${inline(c.q)}</b>${c.followUps.length ? `<br><small>${c.followUps.map(inline).join(" · ")}</small>` : ""}</li>`).join("")}</ol></section>`;
    case "write": return `<section><h4>${inline(b.title)}</h4><p>${inline(b.situation)}</p><ul>${b.task.map(t => `<li>${inline(t)}</li>`).join("")}</ul><p><small>Para empezar: ${b.starters.map(inline).join(" · ")}</small></p><div class="lines"></div></section>`;
    case "recap": return `<section class="box"><h4>Resumen</h4><ul>${b.items.map(r => `<li><b>${inline(r.label)}</b>: ${inline(r.formula)} · <i>${inline(r.example)}</i></li>`).join("")}</ul></section>`;
    case "link": return "";
    default: return "";
  }
}

export function lessonPrintHtml(lesson: LiveLesson, mark: { email: string; date: string }) {
  const key: Key = [];
  const body = lesson.stages.map(stage => `<h2>${esc(stage.icon)} ${inline(stage.title)}</h2>${stage.steps.map(step => `<h3>${inline(step.title)}</h3>${step.blocks.map(b => block(b, key)).join("")}`).join("")}`).join("");
  const markText = `${esc(mark.email)} · ${esc(mark.date)}`;
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(lesson.title)} · ${esc(lesson.level)} · SPANISHCUE</title>
<style>@page{size:A4;margin:16mm 14mm}body{font:11pt/1.45 Georgia,serif;color:#111;max-width:760px;margin:24px auto;padding:0 16px}h1{font:700 22pt/1.1 system-ui,sans-serif;margin:0}h2{font:700 15pt system-ui,sans-serif;margin:22px 0 6px;border-bottom:2px solid #111;break-after:avoid}h3{font:700 12pt system-ui,sans-serif;margin:14px 0 4px;break-after:avoid}h4{margin:8px 0 4px;font:700 11pt system-ui,sans-serif}.sub{color:#444;margin:4px 0 18px}.box{border:1px solid #bbb;border-radius:6px;padding:6px 10px;margin:8px 0;break-inside:avoid}table{border-collapse:collapse;width:100%;margin:6px 0;break-inside:avoid}th,td{border:1px solid #bbb;padding:3px 6px;text-align:left;vertical-align:top}mark{background:#e8f1ff;padding:0 2px}.guide{color:#555;font-style:italic}.tip{background:#f5f5f5;padding:4px 8px}.opts span{display:inline-block;margin-right:14px}.items li{margin:4px 0}.lines{height:120px;background:repeating-linear-gradient(#fff 0 26px,#bbb 26px 27px)}.key{columns:2;font-size:9.5pt}.brand{font:700 9pt system-ui,sans-serif;letter-spacing:1px;color:#555}
.mark{position:fixed;right:6px;bottom:4px;font:8pt system-ui,sans-serif;color:#999;opacity:.8}.bar{font:600 13px system-ui,sans-serif;margin:0 0 16px}.bar button{font:inherit;padding:8px 14px;border-radius:8px;border:1px solid #111;background:#fff;cursor:pointer}@media print{.bar{display:none}}</style></head><body>
<div class="bar"><button type="button" onclick="window.print()">Descargar PDF</button> Elige «Guardar como PDF» en el cuadro de impresión.</div>
<p class="brand">SPANISHCUE</p><h1>${esc(lesson.title)}</h1><p class="sub">${esc(lesson.level)} · ${inline(lesson.subtitle)}</p>
${body}
${key.length ? `<h2>Soluciones</h2><ol class="key">${key.map(k => `<li>${k}</li>`).join("")}</ol>` : ""}
<div class="mark" aria-hidden="true">${markText}</div>
<script>addEventListener("load",function(){setTimeout(function(){window.print()},400)})</script>
</body></html>`;
}
