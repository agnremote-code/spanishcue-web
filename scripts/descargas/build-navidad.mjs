#!/usr/bin/env node
/**
 * Builds the HTML of the free «Material ELE de Navidad» PDF (plan SEO 2026-12-08, nivel 10) from the
 * Christmas guide in app/material-ele/guias.ts, so the PDF and the page never disagree.
 * node scripts/descargas/build-navidad.mjs <outDir>   then: google-chrome --headless --print-to-pdf
 */
import { build } from "esbuild";
import { writeFileSync } from "node:fs";
const out = process.argv[2] || ".";
const r = await build({ stdin: { contents: 'export * from "./app/material-ele/guias.ts";', resolveDir: process.cwd() }, bundle: true, write: false, format: "esm", platform: "node", loader: { ".json": "json" } });
const m = await import(`data:text/javascript;base64,${Buffer.from(r.outputFiles[0].text).toString("base64")}`);
const guide = m.guiaPages.find((g) => g.slug === "actividades-de-navidad-para-clase-de-espanol");
if (!guide) throw new Error("Christmas guide not found");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const md = (s) => esc(s).replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
const sec = (id) => guide.sections.find((s) => s.id === id);
const items = (id, type) => sec(id).blocks.find((b) => b.type === type).items;
const css = `*{box-sizing:border-box}body{font-family:Inter,Arial,sans-serif;color:#06152F;margin:0;padding:28px 34px;font-size:11.5pt;line-height:1.42}h1{font-size:25pt;margin:0 0 4px}h1 span{color:#C0392B}h2{font-size:15pt;margin:20px 0 8px;border-bottom:3px solid #C0392B;padding-bottom:4px;page-break-after:avoid}.act{page-break-inside:avoid;border:1px solid #f0d4d0;border-radius:10px;padding:9px 13px;margin:8px 0}ul{margin:4px 0 4px 18px;padding:0}li{margin:0 0 5px}p{margin:4px 0}.intro{color:#2b4466}.lic{font-size:9.5pt;color:#2b4466;border-top:1px solid #d6e4f5;margin-top:22px;padding-top:8px}`;
const acts = items("ocho-actividades", "ol").map((t, i) => `<div class="act"><p>${i + 1}. ${md(t)}</p></div>`).join("");
const niveles = items("por-nivel", "ul").map((t) => `<li>${md(t)}</li>`).join("");
const datos = items("navidad-hispana", "ul").map((t) => `<li>${md(t)}</li>`).join("");
const lic = `<p class="lic">© SpanishCue · Licencia Creative Commons BY 4.0 (https://creativecommons.org/licenses/by/4.0/deed.es): puedes copiar, adaptar y compartir este material, también con fines comerciales, citando «SpanishCue · spanishcue.com». Versión web con enlaces a cada actividad: spanishcue.com${guide.path}</p>`;
writeFileSync(`${out}/navidad.html`, `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Material ELE de Navidad A1–B2</title><style>${css}</style></head><body><h1>Material ELE de Navidad <span>A1–B2</span></h1><p class="intro">Ocho actividades para la última semana de clase antes de las fiestas, con nivel, minutos, objetivo y la frase para arrancar. Para una clase de 45 minutos: una corta de entrada, una larga en el centro y una de cierre.</p><h2>Ocho actividades de Navidad</h2>${acts}<h2>Qué cambia de un nivel a otro</h2><ul>${niveles}</ul><h2>Datos de la Navidad hispana para abrir conversación</h2><ul>${datos}</ul>${lic}</body></html>`);
console.log("ok", items("ocho-actividades", "ol").length, "actividades");
