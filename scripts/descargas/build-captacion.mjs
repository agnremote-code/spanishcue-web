#!/usr/bin/env node
/**
 * Builds the HTML of the four free PDFs added on 2026-12-22 («PDF, después clase, después pago»: the Google clicks
 * land on guides, listening pages and exercises, and only the pages that give a PDF for an email turn visitors into
 * contacts). Everything comes from the site's own data, so each PDF and its page never disagree:
 *   reyes.html       Reyes Magos guide            (app/material-ele/guias.ts)
 *   ano-nuevo.html   New Year's resolutions guide (app/material-ele/guias.ts)
 *   san-valentin.html and carnaval.html   the two February guides (app/material-ele/guias-febrero.ts), added the same day
 *   dia-de-la-mujer.html   the 8 March guide (app/material-ele/guias-marzo.ts), added 2026-12-30
 *   escucha.html     the 12 free listening clips  (app/material-ele/audios-gratis.json)
 *   ejercicios.html  the exercise bank            (app/material-ele/actividades.ts → ejercicioPages)
 * node scripts/descargas/build-captacion.mjs <outDir>   then print each one with headless Chrome (--print-to-pdf): the
 * A4 size and the margins come from @page, so no print flags are needed.
 */
import { build } from "esbuild";
import { writeFileSync } from "node:fs";

const out = process.argv[2] || ".";
const SITE = "https://spanishcue.com";
const r = await build({
  stdin: { contents: 'export { guiaPages } from "./app/material-ele/guias.ts"; export { ejercicioPages } from "./app/material-ele/actividades.ts"; export { default as clips } from "./app/material-ele/audios-gratis.json";', resolveDir: process.cwd() },
  bundle: true, write: false, format: "esm", platform: "node", loader: { ".json": "json" }, logLevel: "error",
});
const m = await import(`data:text/javascript;base64,${Buffer.from(r.outputFiles[0].text).toString("base64")}`);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** Links stay clickable in the PDF and say where the reader came from. */
const tracked = (path, campaign) => `${SITE}${path}${path.includes("?") ? "&" : "?"}utm_source=pdf&utm_medium=descarga&utm_campaign=${campaign}`;
const md = (s, campaign) => esc(s)
  .replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, (_, label, path) => `<a href="${tracked(path, campaign)}">${label}</a>`)
  .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");

const css = (accent, soft) => `@page{size:A4;margin:13mm 14mm 14mm}*{box-sizing:border-box}body{font-family:Inter,Arial,Helvetica,sans-serif;color:#06152F;margin:0;font-size:10.4pt;line-height:1.42}
.brand{display:flex;justify-content:space-between;align-items:baseline;font-size:8.5pt;font-weight:800;letter-spacing:1.2px;color:${accent};margin:0 0 10px}
.brand span{font-weight:500;letter-spacing:0;color:#2b4466}
h1{font-size:23pt;line-height:1.1;margin:0 0 6px;letter-spacing:-.3px}h1 span{color:${accent}}
h2{font-size:13.5pt;margin:16px 0 7px;border-bottom:3px solid ${accent};padding-bottom:3px;break-after:avoid}
h3{font-size:11pt;margin:0 0 3px;break-after:avoid}
p{margin:4px 0}.intro{color:#2b4466;margin:0 0 4px}
.act{break-inside:avoid;border:1px solid ${soft};border-radius:9px;padding:7px 11px;margin:6px 0}
ul,ol{margin:4px 0 4px 18px;padding:0}li{margin:0 0 4px}
a{color:inherit;text-decoration:underline;text-decoration-color:${accent};text-underline-offset:2px}
.meta{color:${accent};font-weight:700;font-size:9pt;margin:0 0 3px}
.more{break-inside:avoid;margin:14px 0 0;padding:9px 12px;border-radius:9px;background:${soft};font-size:9.6pt}
.lic{font-size:8.3pt;color:#2b4466;border-top:1px solid #d6e4f5;margin-top:12px;padding-top:7px}
.break{break-before:page}`;

const page = (title, accent, soft, extraCss, body) => `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${css(accent, soft)}${extraCss}</style></head><body>${body}</body></html>`;
const brand = (label) => `<p class="brand">SPANISHCUE <span>${esc(label)}</span></p>`;
const more = (campaign, text) => `<p class="more">${text} <a href="${tracked("/", campaign)}"><b>spanishcue.com</b></a></p>`;
const lic = (path, campaign) => `<p class="lic">© SpanishCue · Licencia Creative Commons BY 4.0 (https://creativecommons.org/licenses/by/4.0/deed.es): puedes copiar, adaptar y compartir este material, también con fines comerciales, citando «SpanishCue · spanishcue.com». Versión web: <a href="${tracked(path, campaign)}">spanishcue.com${esc(path)}</a></p>`;

/* ---------- Seasonal guides ---------- */
function seasonal({ slug, file, campaign, title, range, accent, soft, intro, parts, download }) {
  const guide = m.guiaPages.find((g) => g.slug === slug);
  if (!guide) throw new Error(`guide not found: ${slug}`);
  const items = (id, type) => {
    const block = guide.sections.find((s) => s.id === id)?.blocks.find((b) => b.type === type);
    if (!block) throw new Error(`${slug}: no ${type} in ${id}`);
    return block.items;
  };
  const body = parts.map(({ id, type, heading, cards }) => {
    const list = items(id, type);
    if (cards) return `<h2>${esc(heading)}</h2>${list.map((t, i) => `<div class="act"><p>${i + 1}. ${md(t, campaign)}</p></div>`).join("")}`;
    const tag = type === "ol" ? "ol" : "ul";
    return `<h2>${esc(heading)}</h2><${tag}>${list.map((t) => `<li>${md(t, campaign)}</li>`).join("")}</${tag}>`;
  }).join("");
  writeFileSync(`${out}/${file}.html`, page(`${title} ${range}`, accent, soft, "", `${brand("Material para el profesor de ELE")}<h1>${esc(title)} <span>${esc(range)}</span></h1><p class="intro">${esc(intro)}</p>${body}${more(campaign, "Las clases completas para proyectar, con audio, práctica con corrección y conversación, de A1 a C2:")}${lic(download, campaign)}`));
  return { file, activities: items("ocho-actividades", "ol").length };
}

const reyes = seasonal({
  slug: "actividades-de-reyes-magos-en-clase-de-espanol", file: "reyes", campaign: "reyes", title: "Material ELE de Reyes Magos", range: "A1–B2", accent: "#6B3FA0", soft: "#ece4f6",
  download: "/descargas/material-ele-de-reyes-magos",
  intro: "Ocho actividades del Día de Reyes para la primera clase de enero, con nivel, minutos, objetivo y la frase para arrancar. Al final tienes una sesión de 45 minutos ya ordenada.",
  parts: [
    { id: "ocho-actividades", type: "ol", heading: "Ocho actividades de Reyes", cards: true },
    { id: "por-nivel", type: "ul", heading: "Qué cambia de un nivel a otro" },
    { id: "variedades", type: "ul", heading: "España y América: lo que conviene explicar" },
    { id: "sesion-45", type: "ol", heading: "Una sesión de 45 minutos (A2–B1)" },
  ],
});
const anoNuevo = seasonal({
  slug: "propositos-de-ano-nuevo-actividades-ele", file: "ano-nuevo", campaign: "ano_nuevo", title: "Propósitos de año nuevo", range: "A2–C1", accent: "#0B6E4F", soft: "#dff1ea",
  download: "/descargas/material-ele-de-ano-nuevo",
  intro: "Ocho actividades de propósitos de año nuevo para las primeras clases de enero. Cada una practica un punto concreto: ir a, futuro, condicionales, subjuntivo o el balance del año en pasado.",
  parts: [
    { id: "ocho-actividades", type: "ol", heading: "Ocho actividades de propósitos", cards: true },
    { id: "por-nivel", type: "ul", heading: "Qué cambia de un nivel a otro" },
    { id: "errores", type: "ul", heading: "Errores típicos al hablar de propósitos" },
    { id: "tradiciones", type: "ul", heading: "Tradiciones de fin de año en el mundo hispano" },
    { id: "sesion-45", type: "ol", heading: "Una sesión de 45 minutos (B1)" },
  ],
});

// February (2026-12-22): the two guides of app/material-ele/guias-febrero.ts, same sheet.
const sanValentin = seasonal({
  slug: "actividades-de-san-valentin-para-clase-de-espanol", file: "san-valentin", campaign: "san_valentin", title: "Material ELE de San Valentín", range: "A1–C1", accent: "#B4235A", soft: "#f9e3ec",
  download: "/descargas/material-ele-de-san-valentin",
  intro: "Ocho actividades de San Valentín para la clase de español de febrero, con nivel, minutos, objetivo y la frase para arrancar. Ninguna obliga a hablar de la vida sentimental propia. Al final tienes el vocabulario por nivel y una sesión de 45 minutos ya ordenada.",
  parts: [
    { id: "ocho-actividades", type: "ol", heading: "Ocho actividades de San Valentín", cards: true },
    { id: "por-nivel", type: "ul", heading: "Qué cambia de un nivel a otro" },
    { id: "vocabulario", type: "ul", heading: "Vocabulario de San Valentín por nivel" },
    { id: "variedades", type: "ul", heading: "España y América: lo que conviene explicar" },
    { id: "errores", type: "ul", heading: "Errores típicos al hablar de amor" },
    { id: "sesion-45", type: "ol", heading: "Una sesión de 45 minutos (A2–B1)" },
  ],
});
const carnaval = seasonal({
  slug: "actividades-de-carnaval-para-clase-de-espanol", file: "carnaval", campaign: "carnaval", title: "Material ELE de Carnaval", range: "A1–C1", accent: "#C2410C", soft: "#fde8d8",
  download: "/descargas/material-ele-de-carnaval",
  intro: "Ocho actividades de Carnaval para la clase de español, con nivel, minutos y objetivo. Al final tienes el vocabulario por nivel, cinco carnavales del mundo hispano y una sesión de 45 minutos.",
  parts: [
    { id: "ocho-actividades", type: "ol", heading: "Ocho actividades de Carnaval", cards: true },
    { id: "vocabulario", type: "ul", heading: "Vocabulario de Carnaval por nivel" },
    { id: "carnavales", type: "ul", heading: "Cinco carnavales del mundo hispano" },
    { id: "sesion-45", type: "ol", heading: "Una sesión de 45 minutos (A2–B1)" },
  ],
});

// March (2026-12-30): the 8 March guide of app/material-ele/guias-marzo.ts, same sheet.
const mujer = seasonal({
  slug: "actividades-del-dia-de-la-mujer-para-clase-de-espanol", file: "dia-de-la-mujer", campaign: "dia_de_la_mujer", title: "Material ELE del Día de la Mujer", range: "A1–C1", accent: "#6D28D9", soft: "#ede4fb",
  download: "/descargas/material-ele-del-dia-de-la-mujer",
  intro: "Ocho actividades para el 8 de marzo en la clase de español, con nivel, minutos, objetivo y la frase para arrancar. Parten de personas concretas: profesiones, una mujer cercana, biografías y la vida de antes y la de ahora; las opiniones llegan al final. Al final tienes el vocabulario por nivel, seis mujeres del mundo hispano y una sesión de 45 minutos.",
  parts: [
    { id: "ocho-actividades", type: "ol", heading: "Ocho actividades del Día de la Mujer", cards: true },
    { id: "por-nivel", type: "ul", heading: "Qué cambia de un nivel a otro" },
    { id: "vocabulario", type: "ul", heading: "Vocabulario del Día de la Mujer por nivel" },
    { id: "referentes", type: "ul", heading: "Seis mujeres del mundo hispano para llevar a clase" },
    { id: "errores", type: "ul", heading: "Errores típicos al hablar de este tema" },
    { id: "sesion-45", type: "ol", heading: "Una sesión de 45 minutos (A2–B1)" },
  ],
});

/* ---------- Listening booklet ---------- */
const clips = m.clips;
const letters = ["a", "b", "c", "d"];
const levelPath = (level) => `/material-ele/formatos/comprension-auditiva/${level.toLowerCase()}`;
const clipNumber = new Map(clips.map((clip, index) => [clip.id, index + 1]));
const levels = [...new Set(clips.map((clip) => clip.level))];
const seconds = clips.map((clip) => clip.seconds);
const sheet = (clip) => `<div class="act audio"><h3>${clipNumber.get(clip.id)}. ${esc(clip.title)}</h3><p class="meta">${esc(clip.level)} · ${clip.seconds} segundos · ${esc(clip.place)} · Voces: ${clip.speakers.map((s) => `${esc(s.name)} (${esc(s.country)})`).join(", ")}</p><p>${esc(clip.context)} <a href="${SITE}${clip.src}">Escuchar el audio</a></p><ol class="q">${clip.questions.map((q) => `<li>${esc(q.q)}<br><span class="opts">${q.options.map((o, i) => `${letters[i]}) ${esc(o)}`).join(" &nbsp; ")}</span></li>`).join("")}</ol><p class="talk"><b>Para conversar:</b> ${clip.talk.map(esc).join(" · ")}</p></div>`;
const escuchaBody = `${brand("Material para el profesor de ELE")}<h1>Comprensión auditiva <span>${levels[0]}–${levels[levels.length - 1]}</span></h1><p class="intro">${clips.length} audios cortos, de ${Math.min(...seconds)} a ${Math.max(...seconds)} segundos, con voces de distintos países. Cada uno trae cuatro preguntas de comprensión, tres preguntas para conversar, las soluciones y la transcripción.</p><p class="intro"><b>Cómo usarlos:</b> primera escucha sin texto, las cuatro preguntas, segunda escucha con la transcripción y cinco minutos de conversación. Son unos quince minutos de clase por audio.</p><p class="intro"><b>Dónde están los audios:</b> ${levels.map((level) => `<a href="${tracked(levelPath(level), "escucha")}">spanishcue.com${levelPath(level)}</a> (${level})`).join(" · ")}. Se escuchan gratis en el navegador.</p>${levels.map((level) => `<h2>Nivel ${level} · hojas para el alumno</h2>${clips.filter((clip) => clip.level === level).map(sheet).join("")}`).join("")}<h2 class="break">Soluciones</h2><table class="sol">${clips.map((clip) => `<tr><th>${clipNumber.get(clip.id)}. ${esc(clip.title)} (${esc(clip.level)})</th><td>${clip.questions.map((q, i) => `${i + 1}${letters[q.answer]}) ${esc(q.options[q.answer])}`).join(" · ")}</td></tr>`).join("")}</table><h2>Transcripciones</h2>${clips.map((clip) => `<div class="act"><h3>${clipNumber.get(clip.id)}. ${esc(clip.title)} (${esc(clip.level)})</h3>${clip.lines.map((line) => `<p><b>${esc(clip.speakers[line.s]?.name ?? "")}:</b> ${esc(line.text)}</p>`).join("")}</div>`).join("")}${more("escucha", "Las clases de escucha completas, con preguntas de respuesta oculta y conversación, en todos los niveles:")}${lic("/descargas/comprension-auditiva-audios-con-preguntas", "escucha")}`;
writeFileSync(`${out}/escucha.html`, page("Comprensión auditiva: audios con preguntas", "#0B5FBF", "#e1edfb", `.q{margin:5px 0 5px 18px}.q li{margin:0 0 5px}.opts{color:#2b4466}.talk{font-size:9.6pt;color:#2b4466}.sol{width:100%;border-collapse:collapse;font-size:9.6pt}.sol th{text-align:left;font-weight:700;padding:4px 8px 4px 0;vertical-align:top;width:38%}.sol td{padding:4px 0;border-bottom:1px solid #e1edfb}.sol th{border-bottom:1px solid #e1edfb}`, escuchaBody));

/* ---------- Exercise workbook ---------- */
/** The four level pages carry a short exercise each; then the topic exercises, by the level they start at. The listening one needs a text read aloud, so it stays on its page. */
const order = ["A1", "A2", "B1", "B2", "C1", "C2"];
const bounds = (level) => level.split("–").map((l) => order.indexOf(l));
const ejercicios = m.ejercicioPages.filter((p) => p.slug !== "comprension-auditiva");
const shorts = ejercicios.filter((p) => /^[abc][12]$/.test(p.slug));
const topics = ejercicios.filter((p) => !shorts.includes(p)).map((p, index) => ({ p, index })).sort((x, y) => bounds(x.p.level)[0] - bounds(y.p.level)[0] || x.index - y.index).map((x) => x.p);
const all = [...shorts, ...topics];
const exerciseName = (p) => p.exercise.title.replace(/^Ejercicio(?: [ABC][12](?:–[ABC][12])?)?:\s*/, "");
const name = (p) => (shorts.includes(p) ? `Repaso corto: ${exerciseName(p)}` : p.parent.label);
const sentences = all.reduce((sum, p) => sum + p.exercise.items.length, 0);
const sizes = topics.map((p) => p.exercise.items.length);
const top = order[Math.max(...all.map((p) => bounds(p.level).at(-1)))];
const gaps = (text) => esc(text).replace(/_{3,}/g, '<span class="gap"></span>');
const numbered = (list, cls) => `<ol class="${cls}">${list.map((html, i) => `<li><span class="n">${i + 1}.</span><span>${html}</span></li>`).join("")}</ol>`;
const exercise = (p, n) => `<div class="ex"><h3>${n}. ${esc(name(p))} <span class="lv">${esc(p.level)}</span></h3><p class="ins">${esc(p.exercise.instructions.replace(/\s*Abre cada frase para ver la solución(?: y la razón)?\.?/, ""))}</p>${numbered(p.exercise.items.map((item) => gaps(item.q)), "items")}</div>`;
const solutions = (p, n) => `<p class="solrow"><b>${n}. ${esc(name(p))}:</b> ${p.exercise.items.map((item, i) => `${i + 1}. ${esc(item.a)}`).join(" · ")}</p>`;
const ejerciciosBody = `${brand("Material para el profesor de ELE")}<h1>Cuaderno de ejercicios ELE <span>${order[0]}–${top}</span></h1><p class="intro">${all.length} ejercicios de gramática, vocabulario y ortografía: ${sentences} frases para completar, con todas las soluciones al final. Los ${shorts.length} primeros son repasos cortos de ${shorts[0].exercise.items.length} frases, uno por nivel de ${shorts[0].level} a ${shorts.at(-1).level}. Los otros ${topics.length} van por temas, con ${Math.min(...sizes)} a ${Math.max(...sizes)} frases cada uno, ordenados por el nivel en el que empiezan.</p><p class="intro">Ningún ejercicio queda partido entre dos páginas, así que puedes fotocopiar solo el que necesites.</p><h2>Índice</h2>${numbered(all.map((p) => `${esc(name(p))} <span class="lv">${esc(p.level)}</span>`), "toc")}<h2 class="break">Ejercicios</h2>${all.map((p, i) => exercise(p, i + 1)).join("")}<h2 class="break">Soluciones</h2>${all.map((p, i) => solutions(p, i + 1)).join("")}${more("ejercicios", "La clase completa de cada tema, con explicación, práctica con corrección y el PDF del tema entero:")}${lic("/descargas/cuaderno-de-ejercicios-ele", "ejercicios")}`;
writeFileSync(`${out}/ejercicios.html`, page("Cuaderno de ejercicios ELE con soluciones", "#B5530A", "#fbeadb", `ol.toc,ol.items{list-style:none;margin:0;padding:0}ol.toc li,ol.items li{display:grid;grid-template-columns:22px 1fr;column-gap:3px;break-inside:avoid}.n{text-align:right;color:#2b4466}.toc{columns:3;column-gap:20px;font-size:9.2pt}.toc li{margin:0 0 3px}.lv{color:#B5530A;font-weight:700;font-size:8.4pt;white-space:nowrap}.ex{break-inside:avoid;margin:0 0 12px;padding:0 0 9px;border-bottom:1px solid #fbeadb}.items{columns:2;column-gap:24px;margin-top:5px}.items li{margin:0 0 5px}.gap{display:inline-block;width:3.1em;border-bottom:1px solid #06152F;margin:0 1px;vertical-align:baseline}.ins{color:#2b4466;font-size:9.4pt;margin:0 0 4px}.solrow{font-size:9pt;margin:0 0 5px;break-inside:avoid}`, ejerciciosBody));

const built = { reyes, anoNuevo, sanValentin, carnaval, mujer, escucha: { clips: clips.length, levels, seconds: [Math.min(...seconds), Math.max(...seconds)] }, ejercicios: { exercises: all.length, shorts: shorts.length, topics: topics.length, sentences, top } };

console.log(JSON.stringify(built));
