"use client";

import { useState } from "react";
import type { Copy } from "./engine/copy";

/**
 * Start again, or teach without saving. Teachers (PRO) reuse the same week with
 * many students, so they get "Modo clase". A learner on a teacher's link never sees
 * this bar: their progress must stay exactly as they left it.
 */
export default function RestartBar({ t, canUseClassMode, classMode, onClassMode, canRestart, onRestartSection, onRestartWeek }: {
  t: Copy;
  canUseClassMode: boolean;
  classMode: boolean;
  onClassMode: (on: boolean) => void;
  canRestart: boolean;
  onRestartSection: () => void;
  onRestartWeek: () => void;
}) {
  const [asking, setAsking] = useState(false);
  const [done, setDone] = useState(false);
  return (
    <section className={`ae-restart ${classMode ? "is-class-mode" : ""}`} aria-label={canUseClassMode ? t.classMode : t.restartTitle}>
      {canUseClassMode ? (
        <div className="ae-restart-mode">
          <button type="button" role="switch" aria-checked={classMode} className="ae-switch" onClick={() => { setAsking(false); setDone(false); onClassMode(!classMode); }}>
            <i aria-hidden="true" />
            {t.classMode}
          </button>
          <p>{classMode ? t.classModeOn : canRestart ? t.classModeOff : t.classModeStudent}</p>
        </div>
      ) : (
        <p><b>{t.restartTitle}</b> {t.restartHint}</p>
      )}
      {canRestart && !asking && (
        <div className="ae-restart-actions">
          <button type="button" className="ae-ghost" onClick={() => { onRestartSection(); setDone(true); }}>↻ {t.restartSection}</button>
          <button type="button" className="ae-ghost" onClick={() => { setDone(false); setAsking(true); }}>↻ {t.restartWeek}</button>
        </div>
      )}
      {canRestart && asking && (
        <div className="ae-restart-actions" role="group" aria-label={t.restartWeek}>
          <p>{t.restartWeekAsk}</p>
          <button type="button" className="ae-primary" onClick={() => { setAsking(false); onRestartWeek(); setDone(true); }}>{t.restartWeekYes}</button>
          <button type="button" className="ae-ghost" onClick={() => setAsking(false)}>{t.cancel}</button>
        </div>
      )}
      <small role="status">{done ? `✓ ${t.restarted}` : ""}</small>
    </section>
  );
}
