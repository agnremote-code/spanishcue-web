'use client';

import Link from 'next/link';
import { useState } from 'react';
import { trackMarketingEvent } from '../../marketing/analytics';
import { FREE_WALL_PASS_LABEL, FREE_WALL_PLANS_LABEL } from './free-wall';
import type { LiveLesson } from './types';

type State = 'idle' | 'working' | 'pro' | 'error';

/** The topic sheet of the class as a PDF (Ale, 2026-12-03): theory, vocabulary, exercises and answers. PRO. */
export default function PdfButton({ lessonId }: { lessonId: number }) {
  const [state, setState] = useState<State>('idle');
  async function download() {
    if (state === 'working') return;
    setState('working');
    try {
      const response = await fetch(`/api/grammar/pdf?id=${lessonId}`, { credentials: 'same-origin', cache: 'no-store' });
      if (response.status === 401 || response.status === 403) {
        setState('pro');
        trackMarketingEvent('paywall_view', { placement: 'grammar_pdf', cta_type: 'pdf_locked', lesson_id: lessonId });
        return;
      }
      if (!response.ok) throw new Error(String(response.status));
      const data = (await response.json()) as { lesson: LiveLesson; code: string | null; stamp: string };
      const { downloadSheet } = await import('./pdf/download');
      await downloadSheet(data.lesson, data.code, data.stamp);
      setState('idle');
    } catch {
      setState('error');
    }
  }
  return <span className="gl-pdf">
    <button type="button" data-tool="pdf" onClick={download} aria-busy={state === 'working'} title="Descargar el tema completo en PDF: teoría, vocabulario, ejercicios y respuestas">
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 2h9l5 5v15H6z" fill="#fff" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M15 2v5h5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><rect x="3" y="11" width="14" height="7" rx="1.5" fill="#d93f3f" /><text x="10" y="16.6" textAnchor="middle" fontSize="5.6" fontWeight="800" fill="#fff" fontFamily="system-ui,sans-serif">PDF</text></svg>
      <span>{state === 'working' ? 'Preparando…' : 'PDF'}</span>
    </button>
    {state === 'pro' && <span className="gl-pdf-pop" role="dialog" aria-label="PDF del tema">
      <b>El PDF completo del tema es PRO.</b>
      <span>Teoría, vocabulario, ejercicios y respuestas, listo para imprimir.</span>
      <Link href="/pase" className="gl-primary" onClick={() => trackMarketingEvent('cta_click', { placement: 'grammar_pdf', cta_type: 'day_pass', destination: '/pase' })}>{FREE_WALL_PASS_LABEL}</Link>
      <Link href="/pricing" className="gl-ghost">{FREE_WALL_PLANS_LABEL}</Link>
      <button type="button" className="gl-pdf-close" onClick={() => setState('idle')} aria-label="Cerrar">×</button>
    </span>}
    {state === 'error' && <span className="gl-pdf-pop" role="alert"><span>No se pudo preparar el PDF. Prueba otra vez.</span><button type="button" className="gl-pdf-close" onClick={() => setState('idle')} aria-label="Cerrar">×</button></span>}
  </span>;
}
