#!/usr/bin/env node
/**
 * Builds the HTML of the printable placement test (2026-12-22) from app/material-ele/prueba-nivel.ts: a page for the
 * teacher, three sheets for the student (fifty sentences and the writing task, without answers), the oral interview,
 * the answer key with what each sentence measures and a results sheet. Everything comes from that file, so the PDF,
 * the page and /descargas never disagree.
 *   node scripts/descargas/build-prueba-nivel.mjs <outDir>   writes <outDir>/prueba-nivel.html
 * Print it with headless Chrome (--print-to-pdf): the A4 size and the margins come from @page.
 */
import { build } from "esbuild";
import { writeFileSync } from "node:fs";

const out = process.argv[2] || ".";
const SITE = "https://spanishcue.com";
const CAMPAIGN = "nivel";
const ACCENT = "#0B6B63";
const SOFT = "#dcf1ee";
/** Font size of a sheet, in points: it starts at the largest and the page itself shrinks it until the sheet fits. */
const SHEET_MAX = 10.6;
const SHEET_MIN = 8.4;
const r = await build({
  stdin: { contents: 'export * from "./app/material-ele/prueba-nivel.ts";', resolveDir: process.cwd() },
  bundle: true, write: false, format: "esm", platform: "node", logLevel: "error",
});
const m = await import(`data:text/javascript;base64,${Buffer.from(r.outputFiles[0].text).toString("base64")}`);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** Links stay clickable in the PDF and say where the reader came from. */
const tracked = (path) => `${SITE}${path}${path.includes("?") ? "&" : "?"}utm_source=pdf&utm_medium=descarga&utm_campaign=${CAMPAIGN}`;
const blocks = m.nivelBlocks;
const levels = m.NIVEL_LEVELS;
const total = m.nivelItemCount;
const range = `${levels[0]}–${levels[levels.length - 1]}`;
const size = m.NIVEL_BLOCK_SIZE;
const pass = m.NIVEL_PASS;
const lastNumber = (level) => m.nivelFirstNumber(level) + blocks.find((block) => block.level === level).items.length - 1;

/* Every size inside a sheet is in em, so the fitting script at the end of the page can shrink a full sheet until it
 * takes exactly one page: the teacher photocopies whole sheets. */
const css = `@page{size:A4;margin:12mm 14mm 12mm}*{box-sizing:border-box}body{font-family:Inter,Arial,Helvetica,sans-serif;color:#06152F;margin:0 auto;width:182mm}
.sheet{break-before:page;font-size:${SHEET_MAX}pt;line-height:1.4}.sheet:first-child{break-before:auto}
.brand{display:flex;justify-content:space-between;align-items:baseline;font-size:.8em;font-weight:800;letter-spacing:1.2px;color:${ACCENT};margin:0 0 .8em}
.brand span{font-weight:500;letter-spacing:0;color:#2b4466}
h1{font-size:2.35em;line-height:1.08;margin:0 0 .3em;letter-spacing:-.3px}h1 span{color:${ACCENT}}
h2{font-size:1.28em;margin:1em 0 .45em;border-bottom:3px solid ${ACCENT};padding-bottom:.2em}
h3{font-size:1.08em;margin:1em 0 .4em;color:${ACCENT}}
p{margin:.35em 0}.intro{color:#2b4466}
a{color:inherit;text-decoration:underline;text-decoration-color:${ACCENT};text-underline-offset:2px}
ol,ul{margin:.3em 0 .3em 1.5em;padding:0}li{margin:0 0 .3em}
table{width:100%;border-collapse:collapse;font-size:.93em;margin:.3em 0}th,td{text-align:left;padding:.32em .7em .32em 0;border-bottom:1px solid ${SOFT};vertical-align:top}th{font-size:.9em;color:#2b4466;font-weight:700}
.lv{color:${ACCENT};font-weight:700;white-space:nowrap}
.note{background:${SOFT};border-radius:.7em;padding:.6em .9em;margin:.8em 0 0}
.fields{display:flex;gap:1.6em;margin:0 0 .6em;font-size:.95em}.fields span{flex:1;border-bottom:1px solid #06152F;padding-bottom:.15em}.fields span.short{flex:0 0 9em}
.how{color:#2b4466;margin:0 0 .5em}
.q{list-style:none;margin:0;padding:0}.q li{display:grid;grid-template-columns:2em 1fr;margin:0 0 .5em;break-inside:avoid}.q .n{font-weight:700;color:${ACCENT}}
.gap{display:inline-block;width:4.4em;border-bottom:1px solid #06152F;margin:0 2px}
.opts{display:block;color:#2b4466}.opts b{color:#06152F;font-weight:600}
.lines{margin:.6em 0 0}.lines div{border-bottom:1px solid #9fb3c8;height:1.75em}
.key{columns:2;column-gap:2.2em}.key table{break-inside:avoid;font-size:.86em;margin:0 0 .8em}.key caption{text-align:left;font-weight:800;color:${ACCENT};padding:0 0 .2em}.key td:first-child{width:1.9em;color:#2b4466}.key td:nth-child(2){width:38%;font-weight:600}
.box{display:inline-block;width:1em;height:1em;border:1px solid #06152F;vertical-align:-.12em}
.blank{display:inline-block;min-width:7em;border-bottom:1px solid #06152F}
.more{margin:1em 0 0;padding:.7em .9em;border-radius:.7em;background:${SOFT}}
.lic{font-size:.8em;color:#2b4466;border-top:1px solid #d6e4f5;margin-top:1em;padding-top:.6em}
.foot{font-size:.76em;color:#2b4466;margin-top:.9em;border-top:1px solid ${SOFT};padding-top:.4em}`;

/** Runs in the page before printing: shrinks each sheet, a tenth of a point at a time, until it fits one A4 page. */
const fit = `const limit=(297-24)*96/25.4-2;for(const sheet of document.querySelectorAll(".sheet")){let size=${SHEET_MAX};while(sheet.getBoundingClientRect().height>limit&&size>${SHEET_MIN}){size=Math.round((size-.1)*10)/10;sheet.style.fontSize=size+"pt";}sheet.dataset.size=size;}`;

const brand = (label) => `<p class="brand">SPANISHCUE <span>${esc(label)}</span></p>`;
const foot = (label) => `<p class="foot">${esc(label)} · SpanishCue · spanishcue.com</p>`;
const sheet = (html) => `<section class="sheet">${html}</section>`;
const lines = (n) => `<div class="lines">${"<div></div>".repeat(n)}</div>`;

/* ---------------------------------------------------------------- 1. For the teacher */
const results = m.nivelResults.map((row) => `<tr><td>${row.failed ? `Bloque ${levels.indexOf(row.failed) + 1} (${esc(row.failed)}), preguntas ${m.nivelFirstNumber(row.failed)}–${lastNumber(row.failed)}` : "Ninguno: supera los cinco"}</td><td class="lv">${esc(row.start)}</td><td>${esc(row.note)}</td></tr>`).join("");
const teacher = sheet(`${brand("Material para el profesor de ELE")}<h1>Prueba de nivel de español <span>${range}</span></h1><p class="intro"><b>${total} preguntas de opción múltiple en cinco bloques, de ${levels[0]} a ${levels[levels.length - 1]}, una entrevista oral y una tarea escrita, con la clave y una hoja de resultados.</b> Sirve para colocar a un alumno nuevo en el nivel adecuado antes de la primera clase. Es una prueba orientativa: no es un examen oficial ni da un certificado.</p>
<h2>Cómo pasar la prueba</h2><ol><li><b>Entrega las hojas del alumno</b> (páginas 2 a 4), sin la clave. Dile que deje en blanco lo que no sepa: adivinar falsea el resultado.</li><li><b>Tiempo: ${esc(m.NIVEL_MINUTES)}.</b> Un principiante puede parar cuando falle la mayoría de un bloque.</li><li><b>Corrige por bloques</b> de ${size} preguntas con la clave de la página 6. Un bloque está superado con ${pass} aciertos o más.</li><li><b>Haz la entrevista oral</b> (página 5): diez minutos, dos preguntas por nivel, hasta que al alumno le cueste responder.</li><li><b>Anota todo en la hoja de resultados</b> (página 7) y decide el nivel de entrada.</li></ol>
<h2>Cómo se interpreta</h2><p>El nivel de entrada es el <b>primer bloque que el alumno no supera</b>.</p><table><tr><th>Primer bloque no superado</th><th>Empieza en</th><th>Qué hacer</th></tr>${results}</table>
<p class="note"><b>¿Por qué ${pass} de ${size}?</b> Con tres opciones por pregunta, llegar a ${pass} aciertos por azar ocurre menos de 2 veces de cada 100. Si la entrevista o la tarea escrita quedan claramente por debajo del resultado, empieza un nivel antes: es más fácil subir a un alumno que bajarlo.</p>
${foot("Prueba de nivel · instrucciones para el profesor")}`);

/* ---------------------------------------------------------------- 2. For the student */
const item = (entry, number) => `<li><span class="n">${number}.</span><span>${esc(entry.before)}<span class="gap"></span>${esc(entry.after)}<span class="opts">${entry.options.map((option, i) => `<b>${m.nivelLetter(i)})</b> ${esc(option)}`).join(" &nbsp;&nbsp; ")}</span></span></li>`;
const block = (entry) => `<h3>Bloque ${levels.indexOf(entry.level) + 1} · preguntas ${m.nivelFirstNumber(entry.level)} a ${lastNumber(entry.level)}</h3><ol class="q">${entry.items.map((it, i) => item(it, m.nivelFirstNumber(entry.level) + i)).join("")}</ol>`;
const header = (page) => `${brand(`Prueba de nivel de español · hoja ${page} de 3`)}`;
const student1 = sheet(`${header(1)}<p class="fields"><span>Nombre:</span><span class="short">Fecha:</span></p><p class="how">Lee cada frase y rodea la opción correcta: <b>a</b>, <b>b</b> o <b>c</b>. Solo una es correcta. Si no sabes una respuesta, déjala en blanco.</p>${blocks.slice(0, 2).map(block).join("")}${foot("Hoja del alumno")}`);
const student2 = sheet(`${header(2)}${blocks.slice(2, 4).map(block).join("")}${foot("Hoja del alumno")}`);
const writing = `<h3>Tarea escrita</h3><p class="how">Haz solo la tarea que te indique tu profesor.</p><ol>${m.nivelWriting.map((task) => `<li><b>${esc(task.words)}.</b> ${esc(task.task)}</li>`).join("")}</ol>${lines(9)}`;
const student3 = sheet(`${header(3)}${blocks.slice(4).map(block).join("")}${writing}${foot("Hoja del alumno")}`);

/* ---------------------------------------------------------------- 3. Oral interview, key and results */
const oral = sheet(`${brand("Prueba de nivel · para el profesor")}<h2>Entrevista oral: diez minutos</h2><p class="intro">Haz las preguntas en orden y sin prisa. Cuando al alumno le cueste responder a las dos preguntas de un nivel, ese es su techo: su nivel oral es el anterior. No corrijas durante la entrevista; anota.</p><table><tr><th>Nivel</th><th>Preguntas</th><th>Supera el nivel si…</th></tr>${m.nivelOral.map((row) => `<tr><td class="lv">${esc(row.level)}</td><td>${row.questions.map(esc).join("<br>")}</td><td>${esc(row.listen)}</td></tr>`).join("")}</table>
<h2>Tarea escrita: qué mirar</h2><p class="intro">Elige la tarea según el resultado de las preguntas. Sirve para confirmar el nivel, no para poner una nota.</p><table><tr><th>Tarea</th><th>Extensión</th><th>Qué mirar</th></tr>${m.nivelWriting.map((task) => `<tr><td class="lv">${esc(task.band)}</td><td>${esc(task.words)}</td><td>${esc(task.look)}</td></tr>`).join("")}</table>
<h2>Qué cubre cada bloque</h2><table>${blocks.map((entry) => `<tr><td class="lv">${esc(entry.level)}</td><td>${esc(entry.covers)}</td></tr>`).join("")}</table>${foot("Prueba de nivel · entrevista oral y tarea escrita")}`);

const keyTable = (entry) => `<table><caption>Bloque ${levels.indexOf(entry.level) + 1} · ${esc(entry.level)}</caption>${entry.items.map((it, i) => `<tr><td>${m.nivelFirstNumber(entry.level) + i}</td><td>${m.nivelLetter(it.answer)}) ${esc(it.options[it.answer])}</td><td>${esc(it.measures)}</td></tr>`).join("")}</table>`;
const key = sheet(`${brand("Prueba de nivel · para el profesor")}<h2>Clave de respuestas y qué mide cada pregunta</h2><p class="intro">La tercera columna dice qué mide cada frase: las preguntas falladas son la lista de lo primero que hay que trabajar.</p><div class="key">${blocks.map(keyTable).join("")}</div>${foot("Prueba de nivel · clave de respuestas")}`);

const sheetRows = blocks.map((entry) => `<tr><td>Bloque ${levels.indexOf(entry.level) + 1}</td><td class="lv">${esc(entry.level)}</td><td>${m.nivelFirstNumber(entry.level)}–${lastNumber(entry.level)}</td><td><span class="blank" style="min-width:3em"></span> de ${entry.items.length}</td><td><span class="box"></span></td></tr>`).join("");
const resultSheet = sheet(`${brand("Prueba de nivel · para el profesor")}<h2>Hoja de resultados</h2><p class="fields"><span>Alumno:</span><span class="short">Fecha:</span></p><table><tr><th>Bloque</th><th>Nivel</th><th>Preguntas</th><th>Aciertos</th><th>Superado (${pass} o más)</th></tr>${sheetRows}</table>
<p><b>Nivel de entrada</b> (primer bloque no superado): <span class="blank"></span> &nbsp; <b>Nivel oral observado:</b> <span class="blank"></span> &nbsp; <b>Tarea escrita:</b> <span class="blank"></span></p>
<h3>Lo primero que hay que trabajar (según la clave)</h3>${lines(5)}<h3>Objetivos del alumno y plan para las cuatro primeras clases</h3>${lines(7)}
<p class="more">Las clases para cada nivel, listas para proyectar, con teoría, práctica con corrección y conversación, de A1 a C2: <a href="${tracked("/material-ele")}"><b>spanishcue.com/material-ele</b></a>. Versión en pantalla de esta prueba, con corrección al pulsar: <a href="${tracked(m.NIVEL_PATH)}">spanishcue.com${esc(m.NIVEL_PATH)}</a></p>
<p class="lic">© SpanishCue · Licencia Creative Commons BY 4.0 (https://creativecommons.org/licenses/by/4.0/deed.es): puedes copiar, adaptar y compartir este material, también con fines comerciales, citando «SpanishCue · spanishcue.com». Descarga: <a href="${tracked(m.nivelBookletPath)}">spanishcue.com${esc(m.nivelBookletPath)}</a></p>`);

const body = `${teacher}${student1}${student2}${student3}${oral}${key}${resultSheet}`;
writeFileSync(`${out}/prueba-nivel.html`, `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Prueba de nivel de español ${range}: ${total} preguntas con soluciones y hoja de resultados</title><style>${css}</style></head><body>${body}<script>${fit}</script></body></html>`);
console.log(JSON.stringify({ items: total, levels, pass, sheets: 7 }));
