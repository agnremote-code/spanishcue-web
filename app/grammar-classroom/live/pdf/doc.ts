import { SHEET, type Pair, type PdfSheet, type TheoryItem } from './model';

/**
 * pdfmake document for a topic sheet. Pure data (no pdfmake import), so tests and the QA script
 * can build it in Node; ./download.ts turns it into the file in the browser.
 * Look: Ale's «Verbos de cambio» sheet — white page, teal accent, Lato, numbered entries, English in
 * grey italics under each Spanish line.
 */

const INK = '#16263a';
const TEAL = '#0f7f7a';
const SOFT = '#5b6b7c';
const LINE = '#d5dde5';
const PALE = '#eef6f5';

type Node = Record<string, unknown> | string | Node[];
type Run = { text: string; bold?: boolean; italics?: boolean; color?: string };

/** **bold** and [[marked|tone]] become runs; a marked word is bold teal like the class. */
export function runs(text: string, base: Omit<Run, 'text'> = {}): Run[] {
  const out: Run[] = [];
  const re = /\*\*(.+?)\*\*|\[\[([^|\]]+)(?:\|[a-z]+)?\]\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push({ ...base, text: text.slice(last, m.index) });
    if (m[1] !== undefined) out.push({ ...base, text: m[1].replace(/\[\[([^|\]]+)(?:\|[a-z]+)?\]\]/g, '$1'), bold: true });
    else out.push({ ...base, text: m[2], bold: true, color: TEAL });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ ...base, text: text.slice(last) });
  return out.length ? out : [{ ...base, text: '' }];
}

const en = (text: string | undefined, extra: Record<string, unknown> = {}): Node[] =>
  text ? [{ text: runs(text, { italics: true }), color: SOFT, fontSize: 8.6, margin: [0, 1, 0, 0], ...extra }] : [];

const rule = (top = 4, bottom = 6): Node => ({ canvas: [{ type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 0.6, lineColor: LINE }], margin: [0, top, 0, bottom] });

function sectionHead(p: { es: string; en: string }, n: number): Node {
  return {
    margin: [0, 14, 0, 6],
    table: { widths: [4, '*'], body: [[{ text: '', fillColor: TEAL }, { text: [{ text: `${String(n).padStart(2, '0')}  ${p.es.toUpperCase()}`, bold: true, color: INK, fontSize: 13, characterSpacing: 0.6 }, { text: `   ${p.en}`, italics: true, color: SOFT, fontSize: 10 }], margin: [6, 2, 0, 2] }]] },
    layout: 'noBorders',
  };
}

function pairLine(p: Pair, style: Record<string, unknown> = {}): Node[] {
  return [{ text: runs(p.es), ...style }, ...en(p.en)];
}

function labelled(label: { es: string; en: string }, value: Node[]): Node {
  return { columns: [{ width: 62, text: [{ text: `${label.es}`, bold: true, color: INK }, { text: `\n${label.en}`, italics: true, color: SOFT, fontSize: 7.5 }], fontSize: 8.6 }, { width: '*', stack: value }], columnGap: 6, margin: [0, 2, 0, 2] };
}

function theoryItem(t: TheoryItem, n: number): Node {
  switch (t.kind) {
    case 'concept':
      return {
        margin: [0, 4, 0, 2],
        stack: [
          { columns: [{ width: 22, text: String(n).padStart(2, '0'), color: TEAL, bold: true, fontSize: 10, margin: [0, 2, 0, 0] }, { width: '*', stack: [
            { text: [{ text: t.label.es.toUpperCase(), bold: true, color: INK, fontSize: 12 }, ...(t.label.en ? [{ text: `    ${t.label.en}`, italics: true, color: SOFT, fontSize: 9 }] : [])] },
            { text: runs(t.question.es, { italics: true }), color: INK, margin: [0, 2, 0, 0] }, ...en(t.question.en),
            labelled(SHEET.use, pairLine(t.meaning)),
            labelled(SHEET.structure, t.formula.map(f => ({ text: runs(f), margin: [0, 0, 0, 1] }))),
            ...t.examples.flatMap(e => [{ text: runs(e.es, { bold: true, color: TEAL }), margin: [0, 3, 0, 0] }, ...en(e.en)]),
            ...(t.note ? [{ stack: pairLine(t.note, { fontSize: 8.6 }), margin: [0, 4, 0, 0] }] : []),
          ] }] },
          rule(6, 2),
        ],
      };
    case 'compare':
      return {
        margin: [0, 6, 0, 4], unbreakable: true,
        stack: [
          { text: [{ text: t.title.es, bold: true, color: INK, fontSize: 10.5 }, ...(t.title.en ? [{ text: `   ${t.title.en}`, italics: true, color: SOFT, fontSize: 9 }] : [])], margin: [0, 0, 0, 4] },
          { table: { widths: t.columns.map(() => '*'), body: [t.columns.map(c => ({
            fillColor: PALE, margin: [6, 5, 6, 6],
            stack: [
              { text: runs(c.label.es), bold: true, color: TEAL, fontSize: 8.6 }, ...en(c.label.en, { fontSize: 7.6 }),
              { text: runs(c.sentence.es), bold: true, color: INK, margin: [0, 4, 0, 0] }, ...en(c.sentence.en),
              { text: runs(c.idea.es), fontSize: 8.4, margin: [0, 4, 0, 0] }, ...en(c.idea.en, { fontSize: 7.8 }),
            ],
          }))] }, layout: { hLineWidth: () => 0, vLineWidth: () => 3, vLineColor: () => '#ffffff' } },
        ],
      };
    case 'tip':
      return {
        margin: [0, 6, 0, 4], unbreakable: true,
        table: { widths: [3, '*'], body: [[{ text: '', fillColor: TEAL }, { fillColor: PALE, margin: [8, 5, 8, 6], stack: [
          { text: [{ text: t.title.es, bold: true, color: INK }, ...(t.title.en ? [{ text: `   ${t.title.en}`, italics: true, color: SOFT, fontSize: 8.6 }] : [])] },
          { text: runs(t.text.es), margin: [0, 3, 0, 0] }, ...en(t.text.en),
        ] }]] }, layout: 'noBorders',
      };
    case 'table':
      return {
        margin: [0, 6, 0, 4],
        stack: [
          ...(t.title ? [{ text: [{ text: t.title.es, bold: true, color: INK, fontSize: 10.5 }, ...(t.title.en ? [{ text: `   ${t.title.en}`, italics: true, color: SOFT, fontSize: 9 }] : [])], margin: [0, 0, 0, 4] }] : []),
          { table: { headerRows: 1, widths: t.head.map(() => '*'), body: [
            t.head.map(h => ({ text: runs(h), bold: true, color: '#ffffff', fillColor: TEAL, fontSize: 8.4, margin: [3, 3, 3, 3] })),
            ...t.rows.map((r, i) => r.map(c => ({ text: runs(c), fontSize: 8.4, fillColor: i % 2 ? '#f7fafb' : null, margin: [3, 2.5, 3, 2.5] }))),
          ] }, layout: { hLineWidth: () => 0.4, vLineWidth: () => 0, hLineColor: () => LINE } },
          ...(t.note ? [{ stack: pairLine(t.note, { fontSize: 8.4 }), margin: [0, 4, 0, 0] }] : []),
        ],
      };
    case 'dialogue':
      return {
        margin: [0, 6, 0, 4],
        stack: [
          { text: [{ text: t.title.es, bold: true, color: INK, fontSize: 10.5 }, ...(t.title.en ? [{ text: `   ${t.title.en}`, italics: true, color: SOFT, fontSize: 9 }] : [])] },
          { text: runs(t.setting.es, { italics: true }), fontSize: 8.6, margin: [0, 2, 0, 0] }, ...en(t.setting.en),
          ...t.lines.map(l => ({ columns: [{ width: 58, text: l.who, bold: true, color: TEAL, fontSize: 8.8 }, { width: '*', stack: [{ text: runs(l.text.es) }, ...en(l.text.en)] }], margin: [0, 3, 0, 0] })),
        ],
      };
    case 'recap':
      return {
        margin: [0, 6, 0, 4], unbreakable: true,
        stack: [
          { text: [{ text: SHEET.summary.es, bold: true, color: INK, fontSize: 10.5 }, { text: `   ${SHEET.summary.en}`, italics: true, color: SOFT, fontSize: 9 }], margin: [0, 0, 0, 4] },
          { table: { widths: [110, '*'], body: t.items.map(r => [
            { stack: [{ text: runs(r.label.es), bold: true, color: TEAL, fontSize: 8.8 }, ...en(r.label.en, { fontSize: 7.6 })], margin: [0, 3, 0, 3] },
            { stack: [{ text: runs(r.formula), bold: true, color: INK }, { text: runs(r.example) }, { text: runs(r.caption.es), fontSize: 8.4 }, ...en(r.caption.en, { fontSize: 7.8 })], margin: [0, 3, 0, 3] },
          ]) }, layout: { hLineWidth: () => 0.4, vLineWidth: () => 0, hLineColor: () => LINE } },
        ],
      };
  }
}

const LETTERS = 'abcdefgh';

export type DocOptions = { stamp?: string };

export function sheetDocument(sheet: PdfSheet, opts: DocOptions = {}): Record<string, unknown> {
  const content: Node[] = [];
  let section = 0;
  const codeLine = [sheet.level, sheet.code].filter(Boolean).join('  |  ');

  // Header, like the model sheet.
  content.push({ columns: [
    { width: '*', table: { widths: [3, '*'], body: [[{ text: '', fillColor: TEAL }, { text: SHEET.kicker, bold: true, color: TEAL, fontSize: 8.6, characterSpacing: 0.8, margin: [6, 1, 0, 1] }]] }, layout: 'noBorders' },
    { width: 'auto', text: codeLine, bold: true, color: TEAL, fontSize: 9, margin: [0, 2, 0, 0] },
  ] });
  content.push({ text: runs(sheet.title.es), fontSize: 22, bold: true, color: INK, margin: [0, 10, 0, 0], lineHeight: 1.05 });
  if (sheet.title.en) content.push({ text: sheet.title.en, fontSize: 11.5, color: SOFT, margin: [0, 2, 0, 0] });
  content.push({ text: runs(sheet.subtitle.es), fontSize: 9.4, color: INK, margin: [0, 6, 0, 0] });
  content.push(...en(sheet.subtitle.en));
  content.push(rule(8, 2));

  if (sheet.intro.length) {
    content.push({ stack: sheet.intro.flatMap(p => [{ text: runs(p.es), margin: [0, 4, 0, 0] }, ...en(p.en)]), margin: [0, 0, 0, 2] });
  }

  section++;
  content.push(sectionHead(SHEET.theory, section));
  let n = 0;
  for (const t of sheet.theory) content.push(theoryItem(t, t.kind === 'concept' ? ++n : n));

  if (sheet.mistakes.length) {
    section++;
    content.push(sectionHead(SHEET.mistakes, section));
    for (const group of sheet.mistakes) {
      content.push({ table: { widths: ['*', '*'], body: [
        [{ text: [{ text: 'Incorrecto' }, { text: '  Wrong', italics: true, color: SOFT }], color: '#b4483c', bold: true, fontSize: 8 }, { text: [{ text: 'Correcto' }, { text: '  Right', italics: true, color: SOFT }], color: TEAL, bold: true, fontSize: 8 }],
        ...group.items.map(m => [
          { text: runs(m.wrong), decoration: 'lineThrough', decorationColor: '#b4483c', color: '#7b4a44', margin: [0, 3, 0, 3] },
          { stack: [{ text: runs(m.right), bold: true, color: INK }, { text: runs(m.why.es), fontSize: 8.2, margin: [0, 1, 0, 0] }, ...en(m.why.en, { fontSize: 7.6 })], margin: [0, 3, 0, 3] },
        ]),
      ] }, layout: { hLineWidth: (i: number) => (i < 2 ? 0 : 0.4), vLineWidth: () => 0, hLineColor: () => LINE }, margin: [0, 0, 0, 6] });
    }
  }

  if (sheet.vocab.length) {
    section++;
    content.push(sectionHead(SHEET.vocab, section));
    const half = Math.ceil(sheet.vocab.length / 2);
    const col = (items: PdfSheet['vocab']) => ({ width: '*', table: { widths: ['48%', '52%'], body: items.map(v => [
      { text: runs(v.es), bold: true, color: INK, margin: [0, 2.5, 0, 2.5] },
      { stack: [{ text: v.en, italics: true, color: SOFT }, ...(v.note ? [{ text: runs(v.note), fontSize: 7.6, color: SOFT }] : [])], margin: [0, 2.5, 0, 2.5] },
    ]) }, layout: { hLineWidth: (i: number) => (i === 0 ? 0 : 0.4), vLineWidth: () => 0, hLineColor: () => LINE } });
    content.push({ columns: [col(sheet.vocab.slice(0, half)), col(sheet.vocab.slice(half))], columnGap: 16 });
  }

  if (sheet.exercises.length) {
    section++;
    content.push({ ...(sectionHead(SHEET.exercises, section) as Record<string, unknown>), pageBreak: 'before' });
    for (const ex of sheet.exercises) {
      const items: Node[] = ex.items.map((item, i) => ({
        columns: [{ width: 16, text: `${i + 1}.`, bold: true, color: TEAL }, { width: '*', stack: [
          ...(item.context ? [{ text: runs(item.context), fontSize: 8, color: SOFT, bold: true }] : []),
          { text: runs(item.text) },
          ...(item.en ? en(item.en, { fontSize: 7.8 }) : []),
          ...(item.options ? [{ text: item.options.map((o, k) => `${LETTERS[k]}) ${o.replace(/\*\*|\[\[|\]\]|\|[a-z]+\]\]/g, '')}`).join('      '), fontSize: 8.6, color: INK, margin: [0, 2, 0, 0] }] : []),
          ...(item.line ? [{ canvas: [{ type: 'line', x1: 0, y1: 0, x2: 470, y2: 0, lineWidth: 0.5, lineColor: '#b9c4cf', dash: { length: 1.5, space: 2 } }], margin: [0, 13, 0, 0] }] : []),
        ] }], margin: [0, 3, 0, 3], unbreakable: true,
      }));
      content.push({
        margin: [0, 8, 0, 2],
        stack: [
          { unbreakable: true, stack: [
            { text: [{ text: `${SHEET.exercise} ${ex.n}  ·  `, bold: true, color: TEAL, fontSize: 9 }, { text: runs(ex.title.es), bold: true, color: INK, fontSize: 10.5 }, ...(ex.title.en ? [{ text: `   ${ex.title.en}`, italics: true, color: SOFT, fontSize: 8.6 }] : [])] },
            { text: [{ text: ex.instruction.es, color: INK }, { text: `  ${ex.instruction.en ?? ''}`, italics: true, color: SOFT }], fontSize: 8.6, margin: [0, 2, 0, 3] },
          ] },
          ...(ex.bank ? [{ text: ex.bank.map(b => b.replace(/\*\*/g, '')).join('     ·     '), fontSize: 8.6, bold: true, color: TEAL, fillColor: PALE, margin: [0, 0, 0, 4] }] : []),
          ...(ex.reading ? [{ table: { widths: ['*'], body: [[{ fillColor: '#f7fafb', margin: [8, 6, 8, 6], stack: [
            ...(ex.reading.title ? [{ text: ex.reading.title, bold: true, fontSize: 7.6, color: SOFT, characterSpacing: 0.6, margin: [0, 0, 0, 3] }] : []),
            ...ex.reading.lines.map(l => ({ text: runs(l), margin: [0, 0, 0, 3] })),
          ] }]] }, layout: 'noBorders', margin: [0, 0, 0, 4] }] : []),
          ...items,
          ...(ex.open ? [{ stack: [
            { ul: ex.open.task.map(t => ({ text: runs(t) })), margin: [0, 2, 0, 3] },
            ...(ex.open.starters?.length ? [{ text: [{ text: 'Para empezar · To start: ', bold: true, color: TEAL }, { text: ex.open.starters.join('  ·  ') }], fontSize: 8.4 }] : []),
            ...(ex.open.words?.length ? [{ text: [{ text: 'Palabras útiles · Useful words: ', bold: true, color: TEAL }, { text: ex.open.words.join('  ·  ') }], fontSize: 8.4, margin: [0, 2, 0, 0] }] : []),
            ...Array.from({ length: ex.open.lines }, () => ({ canvas: [{ type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 0.5, lineColor: '#c6d0da' }], margin: [0, 17, 0, 0] })),
          ] }] : []),
        ],
      });
    }
  }

  if (sheet.answers.length) {
    content.push({ text: '', pageBreak: 'before' });
    content.push({ text: [{ text: SHEET.answers.es.toUpperCase(), bold: true, color: INK, fontSize: 13, characterSpacing: 0.6 }, { text: `   ${SHEET.answers.en}`, italics: true, color: SOFT, fontSize: 10 }], alignment: 'right', margin: [0, 0, 0, 2] });
    content.push(rule(2, 6));
    const blocks = sheet.answers.map(a => ({
      stack: [
        { text: `${SHEET.exercise} ${a.n} · ${a.title.replace(/\*\*|\[\[|\]\]/g, '')}`, bold: true, italics: true, color: TEAL, fontSize: 7.8, alignment: 'right' },
        ...a.lines.map(l => ({ text: l, italics: true, color: INK, fontSize: 7.6, alignment: 'right', lineHeight: 1.05 })),
      ], margin: [0, 0, 0, 6], unbreakable: a.lines.length < 14,
    }));
    // Three columns balanced by estimated height, set at the bottom right of the page (Ale's brief).
    const wrap = (text: string, perLine: number) => Math.max(1, Math.ceil(text.length / perLine));
    const height = (a: PdfSheet['answers'][number]) => 6 + wrap(`${SHEET.exercise} ${a.n} · ${a.title}`, 40) * 10.2 + a.lines.reduce((h, l) => h + wrap(l, 44) * 9.5, 0);
    const total = sheet.answers.reduce((h, a) => h + height(a), 0);
    const cols: { stack: Node[]; h: number }[] = [{ stack: [], h: 0 }, { stack: [], h: 0 }, { stack: [], h: 0 }];
    let c = 0;
    sheet.answers.forEach((a, i) => {
      if (c < 2 && cols[c].h > 0 && cols[c].h + height(a) / 2 > total / 3) c++;
      cols[c].stack.push(blocks[i]);
      cols[c].h += height(a);
    });
    const tallest = Math.max(...cols.map(col => col.h));
    const room = 762 - 40 - tallest;
    content.push({ columns: cols.map(col => ({ width: '*', stack: col.stack, margin: [0, Math.max(0, room - 8) + (tallest - col.h), 0, 0] })), columnGap: 14 });
  }

  return {
    pageSize: 'A4',
    pageMargins: [40, 36, 40, 44],
    info: { title: `${sheet.title.es} · SPANISHCUE`, author: 'SPANISHCUE', subject: `${sheet.level} ${sheet.code ?? ''}`.trim() },
    defaultStyle: { font: 'Lato', fontSize: 9.2, color: INK, lineHeight: 1.18 },
    content,
    footer: (page: number, pages: number) => ({
      margin: [40, 12, 40, 0],
      columns: [
        { width: '*', text: [{ text: SHEET.footer, italics: true }, { text: `  ${SHEET.footerEn}`, italics: true, color: '#8a98a6' }, ...(opts.stamp ? [{ text: `\n${opts.stamp}`, color: '#a3afbb' }] : [])], fontSize: 7, color: SOFT },
        { width: 40, text: `${page} / ${pages}`, alignment: 'center', fontSize: 7.4, color: SOFT },
        { width: 90, text: SHEET.site, alignment: 'right', fontSize: 7.6, color: SOFT },
      ],
    }),
  };
}

export const LATO = {
  normal: 'Lato-Regular.ttf',
  bold: 'Lato-Bold.ttf',
  italics: 'Lato-Italic.ttf',
  bolditalics: 'Lato-BoldItalic.ttf',
} as const;
