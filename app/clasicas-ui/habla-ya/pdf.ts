import pdfMake from 'pdfmake/build/pdfmake';
import type { Linea } from './arma';
import { numberWord, type Bi, type HablaYaContent, type Parte } from './types';

/**
 * Browser only, loaded on the first click of «PDF» (build/ssr-client-only-plugin.ts keeps it out of the
 * Worker): the whole «Habla ya» class as a printable bilingual handout: phrases, traps, fill-in-your-own
 * sentences and the student's own introduction when he built it in class. Same Lato files as the grammar topic PDF.
 */
// pdfmake ships no types here; the document is plain data.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Content = any;
type TDocumentDefinitions = Record<string, unknown>;
const LATO = { normal: 'Lato-Regular.ttf', bold: 'Lato-Bold.ttf', italics: 'Lato-Italic.ttf', bolditalics: 'Lato-BoldItalic.ttf' } as const;
const NAVY = '#0b2545';
const SEA = '#0f4c81';
const CORAL = '#e8505b';
const SKY = '#e9f4ff';
let fonts: Promise<void> | undefined;

function loadFonts() {
  fonts ??= Promise.all(Object.values(LATO).map(async (file) => {
    const response = await fetch(`/fonts/pdf/${file}`);
    if (!response.ok) throw new Error(`font ${file}`);
    const bytes = new Uint8Array(await response.arrayBuffer());
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return [file, btoa(binary)] as const;
  })).then((entries) => {
    pdfMake.vfs = Object.fromEntries(entries);
    pdfMake.fonts = { Lato: { ...LATO } };
  }).catch((error) => { fonts = undefined; throw error; });
  return fonts;
}

// Emoji are not in Lato: keep them out of the PDF.
const plain = (s: string) => s.replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{1F1E6}-\u{1F1FF}♀♂]/gu, '').replace(/\s{2,}/g, ' ').trim();
const bi = (v: Bi): Content => ({ stack: [{ text: plain(v.es), bold: true, color: NAVY }, { text: plain(v.en), italics: true, color: '#5b6577', fontSize: 9 }] });
const h2 = (text: string, n?: number): Content => ({ text: [n ? { text: `${n}  `, color: CORAL } : '', text], fontSize: 17, bold: true, color: NAVY, margin: [0, 14, 0, 4], headlineLevel: 1 });
const h3 = (text: string): Content => ({ text: text.toUpperCase(), fontSize: 8.5, bold: true, color: SEA, characterSpacing: 1, margin: [0, 10, 0, 4], headlineLevel: 1 });
const table = (rows: Content[][], widths: (string | number)[] = ['*', '*']): Content => ({
  table: { widths, body: rows },
  layout: { hLineWidth: () => 0.5, vLineWidth: () => 0, hLineColor: () => '#d9e2ef', fillColor: (i: number) => (i % 2 ? SKY : null), paddingTop: () => 4, paddingBottom: () => 4 },
});

const BLANK = '________________________';
/** The fill-in line of one «Arma tu frase» part, for the printed handout. */
function blankLine(part: Parte): { line: string; choices: string } {
  let line = '';
  let choices = '';
  if (part.tipo === 'texto') line = part.plantilla.replace('{x}', BLANK);
  if (part.tipo === 'pais') line = `Soy de ${BLANK}. Soy ${BLANK}.`;
  if (part.tipo === 'edad') line = `Tengo ${BLANK} años.`;
  if (part.tipo === 'cantidad') line = part.plantilla.replace('{n}', BLANK);
  if (part.tipo === 'gustos') { line = `Me gusta ${BLANK} y ${BLANK}.`; choices = part.opciones.map((o) => o.es).join(' · '); }
  if (part.tipo === 'chips') choices = part.opciones.map((o) => (o.ella ? `${o.es} / ${o.ella}` : o.es)).join('   ·   ');
  return { line, choices };
}

export function hablaYaDocument(c: HablaYaContent, mine: Linea[] = []): TDocumentDefinitions {
  const body: Content[] = [];
  body.push(
    { text: `${c.serie.es.toUpperCase()} · CLASE ${c.numero}`, color: CORAL, bold: true, fontSize: 10, characterSpacing: 1.5 },
    { text: c.titulo.es, fontSize: 38, bold: true, color: NAVY, margin: [0, 2, 0, 0] },
    { text: `${c.titulo.en} · ${c.lema.en}`, italics: true, color: '#5b6577', margin: [0, 0, 0, 10] },
    {
      table: { widths: ['*'], body: [[{ stack: [{ text: 'TU MISIÓN · YOUR MISSION', bold: true, color: CORAL, fontSize: 9, characterSpacing: 1 }, { text: c.mision.es, margin: [0, 4, 0, 2] }, { text: c.mision.en, italics: true, color: '#5b6577', fontSize: 9 }], margin: [10, 8, 10, 8] }]] },
      layout: { hLineWidth: () => 1.5, vLineWidth: () => 1.5, hLineColor: () => CORAL, vLineColor: () => CORAL },
    },
    h3('Al final de la clase puedes · By the end you can'),
    table(c.logros.map((l, i) => [{ text: String(i + 1), bold: true, color: CORAL }, bi(l)]), [16, '*']),
  );
  c.bloques.forEach((b, bi_) => {
    body.push(h2(plain(b.titulo.es), bi_ + 1), { text: `${b.meta.es}  ·  ${b.meta.en}`, color: '#5b6577', fontSize: 9.5, margin: [0, 0, 0, 4] });
    body.push(h3('Frases listas · Ready-made phrases'), table(b.frases.map((f) => [{ text: plain(f.es), bold: true, color: NAVY }, { text: plain(f.en), italics: true, color: '#5b6577' }])));
    if (b.dialogo?.length) body.push(h3('Así suena de verdad · A real exchange'), table(b.dialogo.map((l) => [{ text: l.quien, bold: true, color: CORAL }, { stack: [{ text: plain(l.es), color: NAVY }, { text: plain(l.en), italics: true, color: '#5b6577', fontSize: 9 }] }]), [70, '*']));
    if (b.alfabeto) body.push(h3('El alfabeto · The alphabet'), { text: b.alfabeto.join(' · '), fontSize: 10 });
    if (b.nacionalidades) body.push(h3('Países y nacionalidades · Countries and nationalities'), table([[{ text: 'País', bold: true }, { text: 'Él', bold: true }, { text: 'Ella', bold: true }], ...b.nacionalidades.map((n) => [n.pais, n.el, n.ella] as Content[])], ['*', '*', '*']));
    if (b.profesiones) body.push(h3('Profesiones · Jobs'), table([[{ text: 'Él', bold: true }, { text: 'Ella', bold: true }, { text: 'English', bold: true }], ...b.profesiones.map((p) => [p.el, p.ella, { text: p.en, italics: true }] as Content[])], ['*', '*', '*']));
    if (b.numeros) {
      const n = b.numeros;
      const cols = [0, 1, 2, 3].map((col) => ({ stack: Array.from({ length: 8 }, (_, r) => col * 8 + r).filter((k) => k < 30).map((k) => ({ text: [{ text: `${k}  `, bold: true, color: CORAL }, n.base[k]], fontSize: 10 })) }));
      body.push(h3('Los números · Numbers'), { columns: cols, columnGap: 10 }, { text: Object.entries(n.decenas).map(([k, v]) => `${k} ${v}`).join(' · '), margin: [0, 6, 0, 2], fontSize: 10, bold: true, color: NAVY }, { text: `31 ${numberWord(31, n)} · 45 ${numberWord(45, n)} · 99 ${numberWord(99, n)}`, fontSize: 10 }, ...(n.centenas ? [{ text: Object.entries(n.centenas).map(([k, v]) => `${k} ${v}`).join(' · '), margin: [0, 4, 0, 0], fontSize: 10, bold: true, color: NAVY }, { text: `150 ${numberWord(150, n)} · 275 ${numberWord(275, n)} · 580 ${numberWord(580, n)}`, fontSize: 10 }] : []), { ul: n.reglas.map((r) => ({ text: [r.es, { text: `  ${r.en}`, italics: true, color: '#5b6577' }], fontSize: 9.5 })), margin: [0, 4, 0, 0] });
    }
    body.push(h3('Ojo · Watch out'));
    b.ojo.forEach((o) => body.push({ text: [{ text: 'No: ', bold: true, color: '#dc2626' }, { text: o.mal, decoration: 'lineThrough', color: '#dc2626' }, '    ', { text: 'Sí: ', bold: true, color: '#16a34a' }, { text: o.bien, bold: true, color: '#16a34a' }], margin: [0, 2, 0, 0] }, { text: `${o.por.es}  ${o.por.en}`, fontSize: 9, color: '#5b6577', margin: [0, 0, 0, 4] }));
    if (b.dato) body.push({ text: [{ text: 'Dato de viaje: ', bold: true }, b.dato.es, { text: `  ${b.dato.en}`, italics: true, color: '#5b6577' }], fontSize: 9.5 });
    if (b.arma?.length) {
      body.push(h3('Arma tu frase · Build your own sentence'));
      b.arma.forEach((part) => {
        const { line, choices } = blankLine(part);
        body.push({ text: [{ text: plain(part.label.es), bold: true, color: NAVY }, { text: `  ${part.label.en}`, italics: true, color: '#5b6577', fontSize: 9 }], margin: [0, 4, 0, 1] });
        if (choices) body.push({ text: choices, fontSize: 9.5, color: '#374151', margin: [10, 0, 0, 1] });
        body.push({ text: line || BLANK + BLANK, color: '#9aa7ba', margin: [10, 2, 0, 3] });
      });
    }
    body.push(h3('Tu turno · Your turn'), { ol: b.habla.map((h) => bi(h)), margin: [0, 0, 0, 2] });
  });
  body.push({ text: '', pageBreak: 'after' });
  body.push(h2('Roleplay'));
  c.roleplays.forEach((r) => body.push({ text: plain(r.titulo.es), bold: true, color: SEA, fontSize: 12, margin: [0, 8, 0, 1] }, { text: `${r.escena.es}  ${r.profe.es}`, fontSize: 10 }, { ol: r.pasos.map((p) => ({ text: p.es, fontSize: 10 })), margin: [0, 2, 0, 0] }));
  if (c.ruleta) body.push(h2(`${plain(c.ruleta.titulo.es)} · ${plain(c.ruleta.titulo.en)}`), { text: c.ruleta.sub.es, fontSize: 10, margin: [0, 0, 0, 4] }, table(c.ruleta.preguntas.map((q) => [{ stack: [{ text: plain(q.es), bold: true, color: NAVY }, { text: plain(q.en), italics: true, color: '#5b6577', fontSize: 9 }] }, { text: q.pista ? plain(q.pista.es) : '', fontSize: 9.5, color: '#374151' }])));
  body.push(h2(`${plain(c.tuyo?.titulo.es ?? 'Mi presentación')} · ${plain(c.tuyo?.titulo.en ?? 'My introduction')}`));
  if (mine.length) body.push({ stack: mine.map((m) => ({ text: [{ text: `${m.es} `, color: NAVY, bold: true }, { text: m.en, italics: true, color: '#5b6577', fontSize: 9 }], margin: [0, 2, 0, 2] })) });
  else body.push({ stack: [...c.bloques.flatMap((b) => (b.arma ?? []).map((part) => { const { line, choices } = blankLine(part); return line || `${choices.split('   ·   ')[0]} / ${BLANK}`; })), ...(c.despedida ? [c.despedida.es] : [])].map((text) => ({ text, margin: [0, 5, 0, 5] })) });
  body.push(h2(plain(c.desafio.titulo.es)), { text: c.desafio.consigna.es, margin: [0, 0, 0, 4] }, { columns: [0, 1].map((col) => ({ stack: c.desafio.checklist.filter((_, i) => i % 2 === col).map((x) => ({ text: `[  ]  ${x.es}`, margin: [0, 3, 0, 3] })) })) }, { text: c.desafio.vuelta.es, bold: true, color: SEA, margin: [0, 10, 0, 2] }, { text: c.desafio.preguntas.map((q) => q.es).join('   ·   '), fontSize: 10 });
  body.push({ text: c.siguiente.es, italics: true, color: CORAL, margin: [0, 14, 0, 0] });
  return {
    pageSize: 'A4',
    pageMargins: [42, 46, 42, 50],
    defaultStyle: { font: 'Lato', fontSize: 11, lineHeight: 1.18, color: '#1f2937' },
    info: { title: `SpanishCue · ${c.serie.es} ${c.numero} · ${c.titulo.es}`, author: 'SpanishCue' },
    footer: (page: number, pages: number) => ({ columns: [{ text: `SpanishCue · ${c.serie.es} ${c.numero} · ${c.titulo.es}`, color: '#8a94a6' }, { text: `${page} / ${pages}`, alignment: 'right', color: '#8a94a6' }], fontSize: 8, margin: [42, 16, 42, 0] }),
    content: body,
    // A heading never stays alone at the bottom of a page.
    pageBreakBefore: (node: { headlineLevel?: number }, following: unknown[]) => node.headlineLevel === 1 && following.length < 3,
  };
}

export async function downloadHablaYaPdf(c: HablaYaContent, mine: Linea[] = []) {
  await loadFonts();
  const name = `SpanishCue_HablaYa_${c.numero}_${c.titulo.es.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9]+/g, '-')}.pdf`;
  await new Promise<void>((resolve) => pdfMake.createPdf(hablaYaDocument(c, mine)).download(name, () => resolve()));
}
