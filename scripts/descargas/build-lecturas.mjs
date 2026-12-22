#!/usr/bin/env node
/**
 * Builds the HTML of the reading-comprehension booklet (2026-12-22): the twenty texts of
 * app/material-ele/lecturas.ts, one sheet per text for the student, and the answer key at the end. Everything comes
 * from that file, so the PDF, the level pages and /descargas never disagree.
 *   node scripts/descargas/build-lecturas.mjs <outDir>   writes <outDir>/lecturas.html
 * Print it with headless Chrome (--print-to-pdf): the A4 size and the margins come from @page.
 */
import { build } from "esbuild";
import { writeFileSync } from "node:fs";

const out = process.argv[2] || ".";
const SITE = "https://spanishcue.com";
const CAMPAIGN = "lectura";
const DOWNLOAD = "/descargas/comprension-lectora-textos-con-preguntas";
const ACCENT = "#A8235E";
const SOFT = "#f9e3ee";
/** Font size of a sheet, in points: it starts at the largest and the page itself shrinks it until the sheet fits. */
const SHEET_MAX = 11;
const SHEET_MIN = 8.4;
const r = await build({
  stdin: { contents: 'export * from "./app/material-ele/lecturas.ts";', resolveDir: process.cwd() },
  bundle: true, write: false, format: "esm", platform: "node", logLevel: "error",
});
const m = await import(`data:text/javascript;base64,${Buffer.from(r.outputFiles[0].text).toString("base64")}`);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** Links stay clickable in the PDF and say where the reader came from. */
const tracked = (path) => `${SITE}${path}${path.includes("?") ? "&" : "?"}utm_source=pdf&utm_medium=descarga&utm_campaign=${CAMPAIGN}`;
const letters = ["a", "b", "c"];
const texts = m.lecturas;
const levels = m.LECTURA_LEVELS;
const number = new Map(texts.map((text, index) => [text.slug, index + 1]));
const words = texts.map(m.lecturaWords);
const questions = m.lecturaQuestionCount(texts);

/* Inside a sheet every size is in em, so the fitting script at the end of the page can shrink a long text until it
 * takes exactly one page: a teacher photocopies one sheet per student. */
const css = `@page{size:A4;margin:12mm 14mm 12mm}*{box-sizing:border-box}body{font-family:Inter,Arial,Helvetica,sans-serif;color:#06152F;margin:0 auto;width:182mm;font-size:10.2pt;line-height:1.4}
.brand{display:flex;justify-content:space-between;align-items:baseline;font-size:8.5pt;font-weight:800;letter-spacing:1.2px;color:${ACCENT};margin:0 0 9px}
.brand span{font-weight:500;letter-spacing:0;color:#2b4466}
h1{font-size:25pt;line-height:1.08;margin:0 0 8px;letter-spacing:-.3px}h1 span{color:${ACCENT}}
h2{font-size:13.5pt;margin:15px 0 7px;border-bottom:3px solid ${ACCENT};padding-bottom:3px;break-after:avoid}
p{margin:4px 0}.intro{color:#2b4466;margin:0 0 5px}
a{color:inherit;text-decoration:underline;text-decoration-color:${ACCENT};text-underline-offset:2px}
ol,ul{margin:3px 0 3px 18px;padding:0}li{margin:0 0 3px}
.steps li{margin:0 0 4px}
.toc{width:100%;border-collapse:collapse;font-size:9.3pt;margin-top:4px}.toc th,.toc td{text-align:left;padding:3px 8px 3px 0;border-bottom:1px solid ${SOFT};vertical-align:top}.toc th{font-size:8.4pt;color:#2b4466;font-weight:700}.toc td:first-child{width:22px;color:#2b4466}.toc .lv{color:${ACCENT};font-weight:700;white-space:nowrap}
.foot{font-size:8pt;color:#2b4466;margin-top:7px;border-top:1px solid ${SOFT};padding-top:4px}
.sheet{break-before:page;font-size:${SHEET_MAX}pt;line-height:1.38}
.sheet .brand{font-size:.8em;margin:0 0 .7em}
.sheet h3{font-size:1.42em;line-height:1.15;margin:0 0 .1em}
.sheet h4{font-size:.84em;margin:.85em 0 .3em;color:${ACCENT};text-transform:uppercase;letter-spacing:.6px}
.sheet .meta{color:${ACCENT};font-weight:700;font-size:.84em;margin:0 0 .6em}
.text{border:1px solid ${SOFT};border-left:4px solid ${ACCENT};border-radius:8px;padding:.7em 1.1em;background:#fff}
.text p{margin:0 0 .42em}.text p:last-child{margin:0}
.q{list-style:none;margin:0;padding:0;font-size:.95em}.q li{display:grid;grid-template-columns:1.5em 1fr;margin:0 0 .32em}.q .n{color:#2b4466}
.gap{display:inline-block;width:4.2em;border-bottom:1px solid #06152F;margin:0 2px}
.opts{display:block;color:#2b4466}
.vf li{grid-template-columns:1.5em 1fr 5em}.vf .box{font-weight:700;color:#2b4466;text-align:right;white-space:nowrap}
.gl{columns:2;column-gap:2em;margin:0;padding:0;list-style:none;font-size:.9em}.gl li{break-inside:avoid;margin:0 0 .22em}
.two{display:grid;grid-template-columns:1.2fr 1fr;column-gap:2em;font-size:.93em}.two h4{font-size:.9em}.two ul{margin:0 0 0 1.1em}.two li{margin:0 0 .18em}.two p{margin:0}
.sheet .foot{font-size:.74em;margin-top:.8em;padding-top:.4em}
.sol{break-inside:avoid;margin:0 0 8px;font-size:9.1pt}.sol b{color:#06152F}.sol .why{color:#2b4466}
.more{break-inside:avoid;margin:14px 0 0;padding:9px 12px;border-radius:9px;background:${SOFT};font-size:9.6pt}
.lic{font-size:8.3pt;color:#2b4466;border-top:1px solid #d6e4f5;margin-top:12px;padding-top:7px}
.break{break-before:page}`;

/** Runs in the page before printing: shrinks each sheet, a tenth of a point at a time, until it fits one A4 page. */
const fit = `const limit=(297-24)*96/25.4-2;for(const sheet of document.querySelectorAll(".sheet")){let size=${SHEET_MAX};while(sheet.getBoundingClientRect().height>limit&&size>${SHEET_MIN}){size=Math.round((size-.1)*10)/10;sheet.style.fontSize=size+"pt";}sheet.dataset.size=size;}`;

const brand = (label) => `<p class="brand">SPANISHCUE <span>${esc(label)}</span></p>`;
const gaps = (item) => `${esc(item.before)}<span class="gap"></span>${esc(item.after)}`;
const numbered = (list, cls) => `<ol class="q ${cls}">${list.map((html, i) => `<li><span class="n">${i + 1}.</span>${html}</li>`).join("")}</ol>`;

const sheet = (text) => `<section class="sheet">${brand(`Comprensión lectora · ${text.level}`)}<h3>${number.get(text.slug)}. ${esc(text.title)}</h3><p class="meta">${esc(text.level)} · ${esc(text.kind)} · ${m.lecturaWords(text)} palabras</p><div class="text">${text.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}</div><h4>1 · Elige la opción correcta</h4>${numbered(text.questions.map((item) => `<span>${gaps(item)}<span class="opts">${item.options.map((o, i) => `${letters[i]}) ${esc(o)}`).join(" &nbsp; ")}</span></span>`), "")}<h4>2 · ¿Verdadero o falso? Busca la frase del texto que lo demuestra</h4>${numbered(text.trueFalse.map((item) => `<span>${esc(item.text)}</span><span class="box">V ☐ &nbsp;F ☐</span>`), "vf")}<h4>3 · Vocabulario</h4><ul class="gl">${text.glossary.map(([term, meaning]) => `<li><b>${esc(term)}:</b> ${esc(meaning)}</li>`).join("")}</ul><div class="two"><div><h4>4 · Para conversar</h4><ul>${text.talk.map((item) => `<li>${esc(item)}</li>`).join("")}</ul></div><div><h4>5 · Para escribir</h4><p>${esc(text.write)}</p></div></div><p class="foot">SpanishCue · spanishcue.com${esc(m.lecturaLevelPath(text.level))} · Soluciones al final del cuadernillo</p></section>`;

const solution = (text) => `<div class="sol"><b>${number.get(text.slug)}. ${esc(text.title)} (${esc(text.level)})</b><br>Opción múltiple: ${text.questions.map((item, i) => `${i + 1}${letters[item.answer]}) ${esc(item.options[item.answer])}`).join(" · ")}<br>Verdadero o falso: <span class="why">${text.trueFalse.map((item, i) => `${i + 1} ${item.answer ? "V" : "F"}. ${esc(item.why)}`).join(" ")}</span></div>`;

const range = `${levels[0]}–${levels[levels.length - 1]}`;
const cover = `${brand("Material para el profesor de ELE")}<h1>Comprensión lectora <span>${range}</span></h1><p class="intro"><b>${texts.length} textos originales en español, de ${Math.min(...words)} a ${Math.max(...words)} palabras, con ${questions} preguntas y todas las soluciones.</b> Hay ${texts.length / levels.length} textos por nivel, con formatos reales: correos, anuncios, chats, reseñas, cartas, artículos, una entrevista y un relato.</p><p class="intro">Cada texto ocupa una hoja para el alumno: el texto, cinco preguntas de opción múltiple, cuatro de verdadero o falso, vocabulario, tres preguntas para conversar y una tarea de escritura. Las soluciones están al final, para que puedas fotocopiar las hojas sin ellas.</p><h2>Cómo usar cada hoja en 15 o 20 minutos</h2><ol class="steps"><li><b>Antes de leer (2 min).</b> Escribe el título en la pizarra y pregunta de qué puede tratar el texto. Aclara dos o tres palabras del vocabulario.</li><li><b>Lectura en silencio (3 a 5 min).</b> Primera lectura sin diccionario y sin detenerse en cada palabra.</li><li><b>Preguntas (6 min).</b> Opción múltiple y verdadero o falso. Pide siempre la frase del texto que justifica la respuesta.</li><li><b>Corrección (3 min).</b> En parejas primero y después con todo el grupo.</li><li><b>Conversación (5 min).</b> Dos de las tres preguntas. La tarea de escritura queda para casa.</li></ol><h2>Los ${texts.length} textos</h2><table class="toc"><tr><th></th><th>Texto</th><th>Tipo de texto</th><th>Nivel</th><th>Palabras</th></tr>${texts.map((text) => `<tr><td>${number.get(text.slug)}</td><td>${esc(text.title)}</td><td>${esc(text.kind)}</td><td class="lv">${esc(text.level)}</td><td>${m.lecturaWords(text)}</td></tr>`).join("")}</table><p class="foot">Versión web con corrección automática: ${levels.map((level) => `<a href="${tracked(m.lecturaLevelPath(level))}">${level}</a>`).join(" · ")} en spanishcue.com${esc(m.LECTURA_PATH)}</p>`;

const body = `${cover}${texts.map(sheet).join("")}<h2 class="break">Soluciones</h2>${texts.map(solution).join("")}<p class="more">Las clases completas para proyectar, con lectura, audio, práctica con corrección y conversación, de A1 a C2: <a href="${tracked("/")}"><b>spanishcue.com</b></a></p><p class="lic">© SpanishCue · Licencia Creative Commons BY 4.0 (https://creativecommons.org/licenses/by/4.0/deed.es): puedes copiar, adaptar y compartir este material, también con fines comerciales, citando «SpanishCue · spanishcue.com». Versión web: <a href="${tracked(DOWNLOAD)}">spanishcue.com${esc(DOWNLOAD)}</a></p>`;

writeFileSync(`${out}/lecturas.html`, `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Comprensión lectora ELE ${range}: ${texts.length} textos con preguntas y soluciones</title><style>${css}</style></head><body>${body}<script>${fit}</script></body></html>`);
console.log(JSON.stringify({ texts: texts.length, levels, words: [Math.min(...words), Math.max(...words)], questions }));
