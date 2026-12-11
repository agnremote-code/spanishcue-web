import pdfMake from 'pdfmake/build/pdfmake';
import { fill, unmark, type ChunksContent } from './types';

/**
 * Browser only, loaded on the first click of «PDF» (build/ssr-client-only-plugin.ts keeps it out of the
 * Worker): the class as a printable chunk deck: every chunk with its meaning, use, examples and the
 * calque to avoid, frames with lines to write the student's own sentences, the dialogue and the
 * spaced review plan. Same Lato files as the other class PDFs.
 */
// pdfmake ships no types here; the document is plain data.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Content = any;
type TDocumentDefinitions = Record<string, unknown>;
const LATO = { normal: 'Lato-Regular.ttf', bold: 'Lato-Bold.ttf', italics: 'Lato-Italic.ttf', bolditalics: 'Lato-BoldItalic.ttf' } as const;
const INK = '#15112b';
const VIOLET = '#5b3df5';
const SOFT = '#f4f2ff';
const MUTED = '#6d6987';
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

const plain = (s: string) => s.replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, '').replace(/\s{2,}/g, ' ').trim();
const h2 = (text: string): Content => ({ text, fontSize: 16, bold: true, color: INK, margin: [0, 14, 0, 6], headlineLevel: 1 });
const LINE = '______________________________________________';

export function chunksDocument(c: ChunksContent): TDocumentDefinitions {
  const body: Content[] = [
    { text: `${c.serie.es.toUpperCase()} · CLASE ${c.numero} · ${c.nivel}`, color: VIOLET, bold: true, fontSize: 10, characterSpacing: 1.5 },
    { text: c.titulo.es, fontSize: 34, bold: true, color: INK, margin: [0, 2, 0, 0] },
    { text: c.lema.es, color: MUTED, margin: [0, 2, 0, 10] },
    {
      table: { widths: ['*'], body: [[{ stack: [{ text: 'CÓMO SE APRENDE UN CHUNK', bold: true, color: VIOLET, fontSize: 9, characterSpacing: 1 }, { text: 'Escucha el chunk → repítelo en voz alta → practícalo con pistas → responde una pregunta real con él → repásalo en un diálogo → úsalo para hablar de ti. Apréndelo entero, como una sola palabra.', margin: [0, 4, 0, 0] }], margin: [10, 8, 10, 8], fillColor: SOFT }]] },
      layout: 'noBorders',
    },
    h2(`Tus ${c.chunks.length} chunks`),
  ];
  c.chunks.forEach((k, n) => {
    const shown = k.es.replace(/___/g, '____');
    body.push({
      unbreakable: true,
      margin: [0, 0, 0, 8],
      table: {
        widths: [22, '*'],
        body: [[
          { text: String(n + 1), bold: true, color: VIOLET, fontSize: 13 },
          { stack: [
            { text: [{ text: shown, bold: true, color: INK, fontSize: 14 }, { text: `   = ${k.en}`, italics: true, color: MUTED }] },
            { text: k.uso.es, fontSize: 9.5, color: '#374151', margin: [0, 2, 0, 2] },
            ...k.ejemplos.map((e) => ({ text: `• ${plain(e.es)}`, fontSize: 10, color: INK })),
            ...(k.huecos ? [{ text: `Cambia el final: ${k.huecos.map((h) => fill(k.es, h.es)).join(' · ')}`, fontSize: 9, color: MUTED, margin: [0, 2, 0, 0] }] : []),
            ...(k.practica?.length ? [{ text: `Practica: ${k.practica.map((p) => p.di.es).join(' · ')}`, fontSize: 9, color: MUTED, margin: [0, 2, 0, 0] }] : []),
            ...(k.pregunta ? [{ text: [{ text: `${k.pregunta.es}  `, bold: true, color: INK }, { text: `→ ${k.pregunta.modelo.es}`, color: VIOLET }], fontSize: 9.5, margin: [0, 2, 0, 0] }] : []),
            ...(k.ojo ? [{ text: [{ text: 'No: ', bold: true, color: '#e11d48' }, { text: k.ojo.mal, decoration: 'lineThrough', color: '#e11d48' }, { text: `   ${k.ojo.por.es}`, color: MUTED }], fontSize: 9, margin: [0, 2, 0, 0] }] : []),
          ] },
        ]],
      },
      layout: { hLineWidth: (i: number) => (i === 1 ? 0.5 : 0), vLineWidth: () => 0, hLineColor: () => '#e7e4f3', paddingBottom: () => 6 },
    });
  });
  const frames = c.chunks.filter((k) => k.es.includes('___'));
  body.push(h2(frames.length ? 'Escribe tus frases' : 'Escribe una frase con cada chunk'));
  (frames.length ? frames : c.chunks).forEach((k) => body.push({ text: [{ text: `${k.es.replace(/\s*___\s*/g, ' ').trim()} `, bold: true, color: INK }, { text: LINE, color: '#b9b4d6' }], margin: [0, 5, 0, 5] }));
  body.push({ text: '', pageBreak: 'after' });
  body.push(h2(`La charla · ${plain(c.dialogo.titulo.es)}`));
  c.dialogo.lineas.forEach((l) => {
    const parts = l.es.split(/(\[\[.*?\]\])/g).filter(Boolean).map((p) => (p.startsWith('[[') ? { text: p.slice(2, -2), bold: true, color: VIOLET } : { text: p, color: INK }));
    body.push({ columns: [{ width: 70, text: l.quien, bold: true, color: MUTED, fontSize: 10 }, { width: '*', text: parts.length ? parts : unmark(l.es) }], margin: [0, 2, 0, 2] });
  });
  (c.bloques ?? []).forEach((b, n) => {
    body.push(h2(`Repaso ${n + 1} · ${plain(b.titulo.es)}`));
    b.lineas.forEach((l) => {
      const parts = l.es.split(/(\[\[.*?\]\])/g).filter(Boolean).map((p) => (p.startsWith('[[') ? { text: p.slice(2, -2), bold: true, color: VIOLET } : { text: p, color: INK }));
      body.push({ columns: [{ width: 90, text: l.quien, bold: true, color: MUTED, fontSize: 10 }, { width: '*', text: parts.length ? parts : unmark(l.es) }], margin: [0, 2, 0, 2] });
    });
  });
  if (c.preguntas?.length) {
    body.push(h2('Habla'), { ol: c.preguntas.map((q) => ({ stack: [{ text: q.es, fontSize: 10.5 }, ...(q.modelo ? [{ text: `Ejemplo: ${q.modelo.es}`, fontSize: 9.5, color: MUTED }] : [])], margin: [0, 0, 0, 5] })) });
  }
  body.push(h2('Plan de repaso'), {
    table: { widths: ['*', '*', '*', '*'], body: [[
      ...[['Hoy', 'Escúchalos y repítelos'], ['Mañana', 'Recuerda sin mirar'], ['En 3 días', 'Úsalos en una charla'], ['En 1 semana', 'Escríbelos de memoria']].map(([d, t]) => ({ stack: [{ text: `[  ]  ${d}`, bold: true, color: VIOLET }, { text: t, fontSize: 9.5 }], fillColor: SOFT, margin: [6, 6, 6, 6] })),
    ]] },
    layout: { hLineWidth: () => 2, vLineWidth: () => 2, hLineColor: () => '#fff', vLineColor: () => '#fff' },
  });
  body.push({ text: c.siguiente.es, italics: true, color: VIOLET, margin: [0, 14, 0, 0] });
  return {
    pageSize: 'A4',
    pageMargins: [42, 46, 42, 50],
    defaultStyle: { font: 'Lato', fontSize: 11, lineHeight: 1.18, color: '#1f2937' },
    info: { title: `SpanishCue · ${c.serie.es} ${c.numero} · ${c.titulo.es}`, author: 'SpanishCue' },
    footer: (page: number, pages: number) => ({ columns: [{ text: `SpanishCue · ${c.serie.es} ${c.numero} · ${c.titulo.es}`, color: '#8a86a3' }, { text: `${page} / ${pages}`, alignment: 'right', color: '#8a86a3' }], fontSize: 8, margin: [42, 16, 42, 0] }),
    content: body,
    pageBreakBefore: (node: { headlineLevel?: number }, following: unknown[]) => node.headlineLevel === 1 && following.length < 3,
  };
}

export async function downloadChunksPdf(c: ChunksContent) {
  await loadFonts();
  const name = `SpanishCue_Chunks_${c.numero}_${c.titulo.es.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9]+/g, '-')}.pdf`;
  await new Promise<void>((resolve) => pdfMake.createPdf(chunksDocument(c)).download(name, () => resolve()));
}
