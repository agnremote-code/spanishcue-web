'use client';
import { useState } from 'react';

/** Same words and look as the reset in StudentBar, for a class opened without a student. */
export function RestartClass({ onRestart }: { onRestart: () => void }) {
  const [confirming, setConfirming] = useState(false);
  return <div className="gl-student" data-class-restart>
    {confirming
      ? <span className="gl-student-confirm">
          <span>¿Borrar las respuestas de esta clase y volver al principio?</span>
          <button type="button" className="gl-chip-button gl-accent" data-class-restart-confirm onClick={() => { setConfirming(false); onRestart(); }}>Sí, empezar de cero</button>
          <button type="button" className="gl-student-add" onClick={() => setConfirming(false)}>No</button>
        </span>
      : <button type="button" className="gl-student-add" data-class-restart-ask onClick={() => setConfirming(true)}>↻ Empezar de cero</button>}
  </div>;
}
