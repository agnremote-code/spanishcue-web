import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { build } from 'esbuild';

// Fase 3 (Ale, 2026-12-01): every conjugated verb points at one real class; no family sends more than 150.
const bundle = await build({ stdin: { contents: `export * from './app/conjugacion/clase-por-verbo'; export { verbos } from './app/conjugacion/verbs'; export { TOP_VERBS } from './app/conjugacion/verbos'; export { newGrammarEntries } from './app/grammar-classroom/catalog'; export { elePages } from './app/material-ele/data'; export { gapFamilies } from './app/ejercicios-gramatica/families';`, resolveDir: process.cwd() }, bundle: true, write: false, format: 'esm', platform: 'node', loader: { '.css': 'empty', '.webp': 'empty', '.png': 'empty', '.jpg': 'empty', '.svg': 'empty', '.mp3': 'empty' } });
const m = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64'));
const rows = m.verbos.map(m.classForVerb);

test('all 1,258 verbs are assigned to one destination', () => {
  assert.equal(m.verbos.length, 1258);
  assert.equal(rows.length, 1258);
  for (const row of rows) assert.ok(m.DESTINATIONS[row.destination], row.verb);
});

test('every destination is a real route (grammar catalog, Material ELE page or own folder)', () => {
  const grammar = new Set(m.newGrammarEntries.map(entry => entry.path));
  const ele = new Set(m.elePages.map(page => `/material-ele/${page.slug}`));
  const dudas = new Set(m.gapFamilies.find(family => family.key === 'dudas').pages.map(page => `/dudas-del-espanol/${page.slug}`));
  for (const [key, target] of Object.entries(m.DESTINATIONS)) {
    const ok = target.path.startsWith('/gramatica/') ? grammar.has(target.path)
      : target.path.startsWith('/material-ele/') ? ele.has(target.path)
      : target.path.startsWith('/dudas-del-espanol/') ? dudas.has(target.path)
      : existsSync(`app${target.path}/page.tsx`);
    assert.ok(ok, `${key}: ${target.path}`);
  }
});

test('the owner table is followed for the named verbs', () => {
  const at = verb => m.classForVerb(verb).path;
  assert.equal(at('ser'), '/la-ciudad-de-los-motores');
  assert.equal(at('estar'), '/la-ciudad-de-los-motores');
  assert.equal(at('tener'), '/material-ele/tener-que-y-hay-que');
  assert.equal(at('gustar'), '/gramatica/gustar-y-encantar');
  for (const verb of ['hacer', 'poner', 'salir', 'venir', 'traer', 'decir', 'agradecer', 'ofrecer']) assert.equal(at(verb), '/gramatica/presente-irregular-hacer-poner-salir-venir', verb);
  for (const verb of ['poder', 'preferir', 'empezar', 'dormir', 'llover']) assert.equal(at(verb), '/gramatica/presente-con-cambio-vocalico', verb);
  for (const verb of ['ir', 'llegar', 'volver', 'viajar', 'conducir', 'manejar']) assert.equal(at(verb), '/gramatica/por-y-para-motivo-y-destino', verb);
  assert.equal(at('saber'), '/dudas-del-espanol/saber-o-conocer');
  assert.equal(at('conocer'), '/dudas-del-espanol/saber-o-conocer');
  for (const verb of ['dar', 'preguntar', 'aconsejar', 'sugerir', 'recomendar', 'rogar']) assert.equal(at(verb), '/gramatica/recomendaciones-sugerir-que-aconsejar-que', verb);
  for (const verb of ['querer', 'esperar', 'desear']) assert.equal(at(verb), '/gramatica/deseos-querer-que-esperar-que-ojala', verb);
  assert.equal(at('servir'), '/gramatica/imperativo-afirmativo-tu-vos-usted');
  assert.equal(at('mantener'), '/gramatica/indefinido-e-imperfecto');
});

test('no family sends more than 150 verbs to one destination, and no verb is left waiting for review', () => {
  const counts = new Map();
  for (const row of rows) if (row.destination !== 'pase') counts.set(`${row.family}→${row.destination}`, (counts.get(`${row.family}→${row.destination}`) || 0) + 1);
  for (const [key, count] of counts) assert.ok(count <= 150, `${key}: ${count}`);
  assert.deepEqual(rows.filter(row => row.revisar).map(row => row.verb), []);
  for (const verb of ['jugar', 'seguir']) assert.equal(m.classForVerb(verb).path, '/gramatica/presente-con-cambio-vocalico', verb);
  for (const family of m.FAMILIES) for (const verb of family.verbs) assert.ok(m.verbos.includes(verb), `${family.family}: ${verb} is not a conjugated verb`);
});

test('Fase 4: A/B/C block on every verb page, after the exercise, with one UTM campaign per variant', async () => {
  const { readFile } = await import('node:fs/promises');
  const blocks = m.verbos.map(m.blockForVerb);
  const count = v => blocks.filter(b => b.variant === v).length;
  const mapped = count('a') + count('b');
  assert.equal(mapped + count('c'), 1258);
  assert.ok(Math.abs(count('a') - count('b')) / mapped < 0.1, `split ${count('a')}/${count('b')}`);
  for (const block of blocks) {
    for (const href of [block.classHref, block.passHref, block.annualHref]) assert.match(href, new RegExp(`utm_source=conjugador&utm_medium=bloque&utm_campaign=conjugador_${block.variant}&utm_content=`));
    if (block.variant === 'c') assert.match(block.classHref, /^\/pase\?/);
  }
  const page = await readFile('app/conjugacion/[verbo]/page.tsx', 'utf8');
  const ui = await readFile('app/conjugacion/ClaseBlock.tsx', 'utf8');
  assert.match(page, /buyBand=\{false\}/);
  assert.ok(page.indexOf('<ClaseBlock') > page.indexOf('id="ejercicio"'), 'block after the exercise');
  assert.ok(page.indexOf('<ClaseBlock') > page.lastIndexOf('<TenseTable'), 'never before the tables');
  // Owner copy, literal (numbers from app/site-facts.ts).
  for (const text of ['¿Enseñás español?', 'Tu próxima clase sobre «{verb}» ya está preparada: gramática, audio, ejercicios y conversación. Una clase completa de 60 minutos.', 'Ver la clase de {topic}', 'O explorá toda la biblioteca 24 horas por {passPrice} →', '{classCount} clases. Cero preparación.', 'Una clase de 60 min con «{verb}» ya montada, y {classCount - 1} más detrás.', '{passPrice} / 24 horas', 'Abrir la clase', 'O quedate el año por {annualPrice} →']) assert.ok(ui.includes(text), text);
  assert.match(ui, /sendFunnelEvent\("conjugation_to_lesson", \{ variant, verb_family: family \}\)/);
});

test('Fase 5: nofollow automatic credit and a mention request with a ready example on the widget page', async () => {
  const { readFile } = await import('node:fs/promises');
  const [snippet, embed, mention, page] = await Promise.all(['app/material-ele/EmbedSnippet.tsx', 'app/embed/conjugador/route.ts', 'app/material-ele/MentionSnippet.tsx', 'app/material-ele/conjugador-para-tu-web/page.tsx'].map(p => readFile(p, 'utf8')));
  assert.ok(snippet.includes('<a href="https://spanishcue.com/conjugacion" rel="nofollow">Conjugador por SpanishCue</a>'));
  assert.ok(embed.includes('rel="nofollow noopener">Conjugador por SpanishCue</a>'));
  assert.match(mention, /<a href="https:\/\/spanishcue\.com\/conjugacion">conjugador de SpanishCue<\/a>/);
  assert.match(mention, /sendFunnelEvent\("widget_copy", \{ variant: "mencion" \}\)/);
  assert.match(page, /<MentionSnippet \/>/);
});

test('Fase 8: vos forms for the three test verbs and the selector wired around the tables only', async () => {
  const { readFile } = await import('node:fs/promises');
  const b = await build({ stdin: { contents: `export { vosForm } from './app/practicar-conjugacion/drill';`, resolveDir: process.cwd() }, bundle: true, write: false, format: 'esm', platform: 'node' });
  const d = await import('data:text/javascript;base64,' + Buffer.from(b.outputFiles[0].text).toString('base64'));
  assert.deepEqual(['hablar', 'tener', 'ser'].map(v => d.vosForm(v, 'presente')), ['hablás', 'tenés', 'sos']);
  assert.deepEqual(['hablar', 'tener', 'ser'].map(v => d.vosForm(v, 'imperativo')), ['hablá', 'tené', 'sé']);
  assert.equal(d.vosForm('tener', 'indefinido'), 'tuviste');
  const page = await readFile('app/conjugacion/[verbo]/page.tsx', 'utf8');
  const region = await readFile('app/conjugacion/RegionTables.tsx', 'utf8');
  assert.ok(page.indexOf('<RegionTables>') < page.indexOf('TENSE_GROUPS.map'));
  assert.ok(page.indexOf('</RegionTables>') < page.indexOf('id="ejercicio"'), 'the exercise stays outside the selector');
  assert.match(region, />España<\/button>/);
  assert.match(region, />Río de la Plata<\/button>/);
  assert.match(region, /Voseo rioplatense\./);
});
