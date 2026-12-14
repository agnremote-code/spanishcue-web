import pdfMake from 'pdfmake/build/pdfmake';
import type { LiveLesson } from '../types';
import { LATO, sheetDocument } from './doc';
import { buildSheet, plain } from './model';

/**
 * Browser only, loaded on the first click of the PDF button (build/ssr-client-only-plugin.ts keeps it
 * out of the Worker): fetch the four Lato files once, draw the topic sheet and save it.
 */
let fonts: Promise<void> | undefined;

function loadFonts() {
  fonts ??= Promise.all(Object.values(LATO).map(async file => {
    const response = await fetch(`/fonts/pdf/${file}`);
    if (!response.ok) throw new Error(`font ${file}`);
    const bytes = new Uint8Array(await response.arrayBuffer());
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return [file, btoa(binary)] as const;
  })).then(entries => {
    pdfMake.vfs = Object.fromEntries(entries);
    pdfMake.fonts = { Lato: { ...LATO } };
  }).catch(error => { fonts = undefined; throw error; });
  return fonts;
}

export function sheetFileName(lesson: Pick<LiveLesson, 'title' | 'level'>, code?: string | null) {
  const slug = plain(lesson.title).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 64).replace(/-[^-]*$/, '');
  return `SpanishCue_${[lesson.level, code, slug].filter(Boolean).join('_')}.pdf`;
}

export async function downloadSheet(lesson: LiveLesson, code: string | null, stamp: string) {
  await loadFonts();
  const sheet = buildSheet(lesson, lesson.pdf, code ?? undefined);
  await new Promise<void>(resolve => pdfMake.createPdf(sheetDocument(sheet, { stamp })).download(sheetFileName(lesson, code), () => resolve()));
}
