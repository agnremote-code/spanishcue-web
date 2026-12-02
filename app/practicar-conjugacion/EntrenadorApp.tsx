"use client";

/**
 * Entrenador de verbos v2 (/practicar-conjugacion): adaptive spaced repetition per conjugated form.
 * Four sections: Practicar (flashcards HARD / EASY or written answers with voice), Verbos (searchable
 * dictionary with exclusions), Progreso (statistics) and Ajustes (dialect and filters).
 * Logic lives in srs.ts. FREE: presente + indefinido, up to the 100 most used verbs; the server
 * says who is PRO (/api/verb-trainer/access). Progress stays in this browser.
 */
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { verbPath } from "../conjugacion/verbos";
import { VERB_GLOSS } from "./copy";
import { THEORY } from "./theory";
import { spokenText } from "./voice-clips";
import { promoWeekActive } from "../promo-config";
import { DISCOUNT_10_OFFERED, DISCOUNT_10_PERCENT } from "../promo-config";
import { TRAINER_ACCESS_PATH, TRAINER_PATH, theoryRows, type Mood } from "./drill";
import type { TenseKey } from "../conjugacion/engine";
import {
  DAILY_GOALS, DIALECT, DIALECTS, FREE_FREQUENCY_MAX, FREE_LIST_MAX, FREQUENCY_LIMITS, LEGACY_STORAGE_KEY, MOOD_NAMES, PRACTICE_MOODS,
  PRACTICE_TENSE, PRACTICE_TENSES, PRONOUNS, STORAGE_KEY_V2, VERBS_BY_FREQUENCY, answerPrefixOf, answersFor, cardOf, changeRating, check,
  checkVoice, conjugationOf, daily, diffMarks, dueCount, emptyState, frequencyRank, isDrillable, isIrregularForm, isNonPersonal, keyOf,
  linkQuery, parseList, parseState, poolFor, poolSize, pronounLabel, record, sanitizeSettings, selectNext, settingsFromLink, statsFor,
  statusOf, terminationOf, undoLast, unpack, validPronoun, verbType, withDialect,
  type Card, type CardPronoun, type Checked, type Dialect, type LearningStatus, type Pick, type PracticeTense, type PronounKey, type Rating,
  type TrainerSettings, type TrainerState, type Undo,
} from "./srs";

type Tab = "practicar" | "verbos" | "progreso" | "ajustes";
type Last = { card: Card; rating: Rating; undo: Undo; mode: TrainerSettings["mode"]; verdict?: Checked["verdict"]; typed?: string };
type Recognizer = {
  lang: string; interimResults: boolean; maxAlternatives: number; continuous: boolean;
  start(): void; abort(): void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
};
const noSubscribe = () => () => {};
function recognizerClass(): (new () => Recognizer) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => Recognizer; webkitSpeechRecognition?: new () => Recognizer };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}
const hasSpeechSynthesis = () => typeof window !== "undefined" && "speechSynthesis" in window;

function loadState(): TrainerState {
  try { return parseState(window.localStorage.getItem(STORAGE_KEY_V2), window.localStorage.getItem(LEGACY_STORAGE_KEY)); } catch { return emptyState(); }
}
function saveState(state: TrainerState) {
  try { window.localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(state)); } catch { /* private mode: progress lives for this visit */ }
}

/** Ale's recorded clips (public/audio/entrenador/manifest.json, text → [file, start, end]), fetched once per visit. */
const VOICE_DIR = "/audio/entrenador";
let voiceClips: Record<string, [string, number, number]> | null = null;
let voiceClipsRequested = false;
let voicePlayer: HTMLAudioElement | null = null;
function loadVoiceClips() {
  if (voiceClipsRequested || typeof window === "undefined") return;
  voiceClipsRequested = true;
  fetch(`${VOICE_DIR}/manifest.json`)
    .then((response) => (response.ok ? response.json() : null))
    .then((data) => { voiceClips = (data as { clips?: Record<string, [string, number, number]> } | null)?.clips ?? null; })
    .catch(() => { voiceClips = null; });
}

/** The browser's own Spanish voice of the chosen variant: fallback for forms without a recorded clip. */
function speakWithBrowser(text: string, dialect: Dialect) {
  if (!hasSpeechSynthesis() || !text) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const voices = synth.getVoices();
  const wanted = DIALECT.get(dialect)!.voice;
  const voice = wanted.map((lang) => voices.find((item) => item.lang.replace("_", "-").startsWith(lang))).find(Boolean) ?? voices.find((item) => item.lang.startsWith("es"));
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang ?? wanted[0];
  utterance.rate = 0.92;
  synth.speak(utterance);
}

/** Reads the form aloud: Ale's recording when there is one (looked up synchronously so iOS keeps the tap), else the browser voice. */
function speak(text: string, dialect: Dialect) {
  if (!text) return;
  const clip = voiceClips?.[text];
  if (!clip || typeof Audio === "undefined") { speakWithBrowser(text, dialect); return; }
  if (hasSpeechSynthesis()) window.speechSynthesis.cancel();
  voicePlayer?.pause();
  // One MP3 per verb and tense; the media fragment plays just this form.
  const [file, start, end] = clip;
  const player = new Audio(`${VOICE_DIR}/${file}#t=${start},${end}`);
  voicePlayer = player;
  player.play().catch(() => { if (voicePlayer === player) speakWithBrowser(text, dialect); });
}

const tenseLabel = (tense: PracticeTense) => PRACTICE_TENSE.get(tense)!.label;
const moodOf = (tense: PracticeTense) => PRACTICE_TENSE.get(tense)!.mood;
const STATUS_LABEL: Record<LearningStatus, string> = { new: "Nueva", learning: "Aprendiendo", difficult: "Difícil", mastered: "Dominada" };
const SOURCE_LABEL: Record<Pick["source"], string> = { due: "Repaso", difficult: "Para reforzar", new: "Nueva", review: "Repaso extra" };
const fullAnswer = (card: Card, answer: string) => `${answerPrefixOf(card.tense) ? `${answerPrefixOf(card.tense)} ` : ""}${answer}`;
const spoken = spokenText;

export default function EntrenadorApp() {
  const [state, setState] = useState<TrainerState>(emptyState);
  const stateRef = useRef(state);
  const [settings, setSettings] = useState<TrainerSettings>(() => sanitizeSettings(null, false).settings);
  const [pro, setPro] = useState(false);
  const [via, setVia] = useState<"pro" | "pase" | "free">("free");
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<Tab>("practicar");
  const [notice, setNotice] = useState("");
  const [locked, setLocked] = useState("");
  const canListen = useSyncExternalStore(noSubscribe, () => Boolean(recognizerClass()), () => false);
  const canSpeakAloud = useSyncExternalStore(noSubscribe, hasSpeechSynthesis, () => false);

  // Saved progress and settings, then a shared link on top; PRO only after the server says so.
  useEffect(() => {
    let alive = true;
    const init = () => {
    const saved = loadState();
    const query = window.location.search ? new URLSearchParams(window.location.search) : null;
    const base = sanitizeSettings(saved.settings, false).settings;
    const fromLink = query ? settingsFromLink(query, saved.settings ?? base) : null;
    const wanted = fromLink ?? saved.settings ?? base;
    setState(saved);
    stateRef.current = saved;
    setSettings(sanitizeSettings(wanted, false).settings);
    setReady(true);
    loadVoiceClips();
    fetch(TRAINER_ACCESS_PATH, { credentials: "same-origin" })
      .then((response) => (response.ok ? (response.json() as Promise<{ pro?: boolean; via?: "pro" | "pase" | "free" }>) : null))
      .then((data) => {
        if (!alive) return;
        if (!data?.pro) {
          const removed = sanitizeSettings(wanted, false).removed;
          if (fromLink && removed.length) setNotice(`Este enlace incluye ${removed.map((key) => PRACTICE_TENSE.get(key)!.short).join(", ")}: son tiempos de SpanishCue PRO. Practica el resto gratis.`);
          return;
        }
        setPro(true);
        setVia(data.via ?? "pro");
        setSettings(sanitizeSettings(wanted, true).settings);
      })
      .catch(() => { /* offline: the free trainer keeps working */ });
    };
    init();
    return () => { alive = false; };
  }, []);

  const commit = useCallback((next: TrainerState) => {
    stateRef.current = next;
    setState(next);
    saveState(next);
  }, []);

  // Settings are part of the saved state; changing them never touches the learning records.
  const updateSettings = useCallback((patch: Partial<TrainerSettings> | ((current: TrainerSettings) => TrainerSettings)) => {
    setSettings((current) => {
      const merged = typeof patch === "function" ? patch(current) : { ...current, ...patch };
      const next = sanitizeSettings(merged, pro).settings;
      commit({ ...stateRef.current, settings: next, updatedAt: Date.now() });
      return next;
    });
  }, [commit, pro]);

  const goal = daily(state, settings.dailyGoal);
  const streak = useMemo(() => statsFor(state).streak, [state]);

  return (
    <div className="vt-app ent" data-tab={tab}>
      <header className="ent-top">
        <nav className="ent-tabs" aria-label="Entrenador de verbos">
          {([["practicar", "Practicar"], ["verbos", "Verbos"], ["progreso", "Progreso"], ["ajustes", "Ajustes"]] as [Tab, string][]).map(([key, label]) => (
            <button type="button" key={key} aria-pressed={tab === key} onClick={() => setTab(key)}>{label}</button>
          ))}
        </nav>
        <div className="ent-goal" title={`Meta del día: ${goal.done} de ${goal.goal}`}>
          <span className="ent-ring" style={{ ["--p" as string]: `${goal.percent}%` }} data-done={goal.reached || undefined} aria-hidden="true"><b>{goal.reached ? "✓" : goal.done}</b></span>
          <span className="ent-goal-text"><b>{goal.done}/{goal.goal}</b> hoy{streak > 0 && <> · 🔥 {streak} {streak === 1 ? "día" : "días"}</>}</span>
        </div>
      </header>
      {notice && <p className="vt-notice" role="status">{notice}</p>}
      {locked && <ProNote what={locked} onClose={() => setLocked("")} />}

      {tab === "practicar" && (
        <Practice
          ready={ready} state={state} settings={settings} commit={commit} updateSettings={updateSettings}
          canListen={canListen} canSpeakAloud={canSpeakAloud} openSettings={() => setTab("ajustes")} pro={pro}
        />
      )}
      {tab === "verbos" && <Dictionary state={state} settings={settings} updateSettings={updateSettings} canSpeakAloud={canSpeakAloud} pro={pro} />}
      {tab === "progreso" && <Progress state={state} settings={settings} />}
      {tab === "ajustes" && <SettingsPanel settings={settings} updateSettings={updateSettings} pro={pro} via={via} onLocked={setLocked} canSpeakAloud={canSpeakAloud} />}
      {!pro && tab !== "ajustes" && !locked && <ProNote compact />}
    </div>
  );
}

// ── Practicar ──

function Practice({ ready, state, settings, commit, updateSettings, canListen, canSpeakAloud, openSettings, pro }: {
  ready: boolean; state: TrainerState; settings: TrainerSettings; commit: (next: TrainerState) => void;
  updateSettings: (patch: Partial<TrainerSettings>) => void; canListen: boolean; canSpeakAloud: boolean; openSettings: () => void; pro: boolean;
}) {
  const pool = useMemo(() => poolFor(settings), [settings]);
  const [current, setCurrent] = useState<Pick | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [typed, setTyped] = useState("");
  const [result, setResult] = useState<Checked | null>(null);
  const [heard, setHeard] = useState(false);
  const [last, setLast] = useState<Last | null>(null);
  const [celebrate, setCelebrate] = useState(false);
  const [theoryOpen, setTheoryOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [listening, setListening] = useState(false);
  const [micNote, setMicNote] = useState("");
  const peeked = useRef(false);
  const input = useRef<HTMLInputElement>(null);
  const recognizer = useRef<Recognizer | null>(null);
  const advanceTimer = useRef<number | undefined>(undefined);
  const stateRef = useRef(state);
  useEffect(() => { stateRef.current = state; }, [state]);
  useEffect(() => () => { recognizer.current?.abort(); window.clearTimeout(advanceTimer.current); }, []);

  const show = useCallback((lastKey?: string) => {
    window.clearTimeout(advanceTimer.current);
    recognizer.current?.abort();
    const next = selectNext(stateRef.current, pool, { lastKey });
    setCurrent(next);
    setRevealed(false);
    setTyped("");
    setResult(null);
    setHeard(false);
    setMicNote("");
    setTheoryOpen(false);
    setMenu(false);
    peeked.current = false;
    if (next && settings.mode === "written") window.setTimeout(() => input.current?.focus({ preventScroll: true }), 30);
  }, [pool, settings.mode]);

  // A new card whenever the filters or the mode change (progress is kept).
  useEffect(() => { if (ready) show(); }, [ready, show]);

  const card = current?.card ?? null;
  const answers = card ? answersFor(card) : [];
  const finish = useCallback((rating: Rating, extra: { verdict?: Checked["verdict"]; typed?: string } = {}) => {
    if (!card) return;
    const recorded = record(stateRef.current, card, rating, settings.mode, settings.dailyGoal, extra);
    stateRef.current = recorded.state;
    commit(recorded.state);
    setLast({ card, rating, undo: recorded.undo, mode: settings.mode, ...extra });
    if (recorded.goalReachedNow) setCelebrate(true);
    return keyOf(card);
  }, [card, commit, settings.mode, settings.dailyGoal]);

  // Flashcards: reveal, then the student rates the form. The next card loads at once.
  const reveal = () => {
    if (!card || revealed) return;
    setRevealed(true);
    if (settings.audio && settings.autoAudio) speak(spoken(card, answers[0]), settings.dialect);
  };
  const rateCard = (rating: Rating) => {
    if (!card || !revealed) return;
    const key = finish(peeked.current ? "hard" : rating);
    show(key);
  };

  // Written answers: checked automatically; the rating follows from the result.
  const submit = (event?: FormEvent, giveUp = false, voice?: { result: Checked; heard: string }) => {
    event?.preventDefault();
    if (!card) return;
    if (result) { show(keyOf(card)); return; }
    if (!giveUp && !voice && !typed.trim()) { input.current?.focus(); return; }
    recognizer.current?.abort();
    const outcome = voice ? voice.result : giveUp ? { ...check(card, "", true), verdict: "empty" as const } : check(card, typed, settings.strictAccents);
    setResult(outcome);
    setHeard(Boolean(voice));
    const rating: Rating = outcome.accepted && !peeked.current ? "easy" : "hard";
    const key = finish(rating, { verdict: outcome.verdict, typed: voice ? voice.heard : typed.trim() });
    if (settings.audio && settings.autoAudio) speak(spoken(card, outcome.expected), settings.dialect);
    if (outcome.verdict === "correct" && rating === "easy") advanceTimer.current = window.setTimeout(() => show(key), 900);
  };

  const listen = () => {
    const Speech = recognizerClass();
    if (!Speech || !card || result) return;
    if (listening) { recognizer.current?.abort(); return; }
    const rec = new Speech();
    rec.lang = DIALECT.get(settings.dialect)!.voice[0];
    rec.interimResults = true;
    rec.maxAlternatives = 5;
    rec.continuous = false;
    let done = false;
    rec.onresult = (event) => {
      const lastResult = event.results[event.results.length - 1];
      const guesses = Array.from({ length: lastResult.length }, (_, index) => lastResult[index].transcript);
      setTyped((guesses[0] ?? "").trim().toLowerCase());
      if (lastResult.isFinal && !done) {
        done = true;
        const voice = checkVoice(card, guesses);
        setTyped(voice.heard);
        submit(undefined, false, voice);
      }
    };
    rec.onerror = (event) => {
      if (event.error === "not-allowed" || event.error === "service-not-allowed") setMicNote("El micrófono está bloqueado. Actívalo en el navegador o escribe la respuesta.");
      else if (event.error === "no-speech") setMicNote("No te escuché. Toca el micrófono y habla cerca del teléfono, o escribe la respuesta.");
      else if (event.error !== "aborted") setMicNote("La voz no está disponible ahora. Escribe la respuesta.");
    };
    rec.onend = () => { setListening(false); recognizer.current = null; };
    recognizer.current = rec;
    setMicNote("");
    setTyped("");
    try { rec.start(); setListening(true); } catch { setMicNote("La voz no está disponible ahora. Escribe la respuesta."); }
  };

  // Corrects the last rating (counted once) or takes it back completely.
  const correctLast = (rating: Rating) => {
    if (!last || last.rating === rating) return;
    const recorded = changeRating(stateRef.current, last.undo, last.card, rating, last.mode, settings.dailyGoal, { verdict: last.verdict, typed: last.typed });
    stateRef.current = recorded.state;
    commit(recorded.state);
    setLast({ ...last, rating, undo: recorded.undo });
  };
  const undo = () => {
    if (!last) return;
    const next = undoLast(stateRef.current, last.undo);
    stateRef.current = next;
    commit(next);
    setLast(null);
    window.clearTimeout(advanceTimer.current);
    setCurrent({ card: last.card, source: "review" });
    setRevealed(false); setTyped(""); setResult(null); setHeard(false); peeked.current = false;
  };

  const exclude = (what: "form" | "verb") => {
    if (!card) return;
    if (what === "form") updateSettings({ excludedCards: [...settings.excludedCards, keyOf(card)] });
    else updateSettings({ excludedVerbs: [...settings.excludedVerbs, card.verb] });
    setMenu(false);
  };

  // Keyboard: Space / Enter shows the answer, 1 = Difícil, 2 = Fácil (flashcards).
  useEffect(() => {
    if (settings.mode !== "flashcard" || theoryOpen) return;
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (!revealed && (event.key === " " || event.key === "Enter")) { event.preventDefault(); reveal(); }
      else if (revealed && event.key === "1") rateCard("hard");
      else if (revealed && event.key === "2") rateCard("easy");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const due = useMemo(() => dueCount(state, pool), [state, pool]);
  const size = useMemo(() => poolSize(pool), [pool]);
  const goal = daily(state, settings.dailyGoal);
  const tenseInfo = card ? PRACTICE_TENSE.get(card.tense)! : null;
  const gloss = card ? VERB_GLOSS[card.verb] : undefined;
  const status = card ? statusOf(state.records[keyOf(card)] ? unpack(state.records[keyOf(card)]) : null) : "new";
  const theoryTense = card && !isNonPersonal(card.tense) && card.tense !== "progresivo" ? (card.tense as Exclude<TenseKey, "subjImperfectoSe">) : null;

  return (
    <section className="ent-practice" aria-label="Práctica">
      <div className="ent-bar">
        <div className="ent-mode" role="radiogroup" aria-label="Modo de práctica">
          <button type="button" role="radio" aria-checked={settings.mode === "flashcard"} onClick={() => updateSettings({ mode: "flashcard" })}>Tarjetas</button>
          <button type="button" role="radio" aria-checked={settings.mode === "written"} onClick={() => updateSettings({ mode: "written" })}>Escribir</button>
        </div>
        <button type="button" className="ent-summary" onClick={openSettings} title="Cambiar qué practicas">
          <span>{DIALECT.get(settings.dialect)!.label}</span>
          <span>{settings.tenses.length === 1 ? PRACTICE_TENSE.get(settings.tenses[0])!.short : `${settings.tenses.length} tiempos`}</span>
          <span>{settings.useList ? `Mi lista (${pool.verbs.length})` : `${pool.verbs.length} verbos`}</span>
          <span className="ent-summary-edit">Cambiar</span>
        </button>
      </div>
      <p className="ent-meta">{size.toLocaleString("es")} formas en juego · {due} para repasar ahora</p>

      {celebrate && (
        <div className="ent-celebrate" role="status">
          <b>¡Meta del día cumplida!</b> {goal.done} formas hoy. Puedes seguir practicando: todo suma para tus repasos.
          <button type="button" className="vt-link" onClick={() => setCelebrate(false)}>Seguir</button>
        </div>
      )}

      {!ready ? <div className="vt-panel ent-card ent-skeleton" aria-hidden="true" /> : !card ? (
        <div className="vt-panel ent-empty">
          <h2 className="vt-h">No hay formas para practicar</h2>
          <p>Con estos filtros no queda ninguna forma (o las excluiste todas). Cambia los tiempos, las personas o los verbos.</p>
          <button type="button" className="vt-primary" onClick={openSettings}>Abrir ajustes</button>
        </div>
      ) : (
        <form className="vt-panel ent-card" data-mood={moodOf(card.tense)} data-verdict={result ? (result.accepted ? "correct" : "wrong") : undefined} onSubmit={settings.mode === "written" ? submit : (event) => { event.preventDefault(); reveal(); }}>
          <div className="ent-card-top">
            <span className="ent-source" data-source={current?.source}>{SOURCE_LABEL[current!.source]}{status !== "new" && current?.source !== "new" ? ` · ${STATUS_LABEL[status]}` : ""}</span>
            <div className="ent-card-tools">
              {theoryTense && (
                <button type="button" className="vt-theory-btn" onClick={() => { if (!revealed && !result) peeked.current = true; setTheoryOpen(true); }} aria-haspopup="dialog">Ver teoría</button>
              )}
              <button type="button" className="ent-more" aria-expanded={menu} aria-label="Más opciones" onClick={() => setMenu(!menu)}>⋯</button>
              {menu && (
                <div className="ent-menu" role="menu">
                  <button type="button" role="menuitem" onClick={() => exclude("form")}>No practicar esta forma</button>
                  <button type="button" role="menuitem" onClick={() => exclude("verb")}>No practicar «{card.verb}»</button>
                  <a role="menuitem" href={verbPath(card.verb)} target="_blank" rel="noopener">Ver toda la conjugación ↗</a>
                </div>
              )}
            </div>
          </div>
          {gloss && <p className="ent-gloss" lang="en">{gloss}</p>}
          <p className="ent-verb" lang="es">{card.verb}</p>
          <p className="ent-tense">{tenseInfo!.label}</p>
          {card.pronoun !== "-" && <p className="ent-person" lang="es">{pronounLabel(card.tense, card.pronoun)}</p>}

          {settings.mode === "flashcard" ? (
            <>
              <div className="ent-answer" aria-live="polite">
                {revealed ? (
                  <>
                    <p className="ent-form" lang="es">{fullAnswer(card, answers[0])}</p>
                    {answers.length > 1 && <p className="ent-also" lang="es">También: {answers.slice(1).map((form) => fullAnswer(card, form)).join(", ")}</p>}
                    {isIrregularForm(card) && <p className="ent-irregular">Forma irregular</p>}
                  </>
                ) : <p className="ent-hidden">Piénsalo y di la forma en voz alta</p>}
              </div>
              <div className="ent-actions">
                {!revealed ? (
                  <button type="submit" className="vt-primary ent-wide">Mostrar respuesta</button>
                ) : (
                  <>
                    {settings.audio && canSpeakAloud && <AudioButton onClick={() => speak(spoken(card, answers[0]), settings.dialect)} />}
                    <button type="button" className="ent-rate" data-rate="hard" onClick={() => rateCard("hard")}>Difícil<small>1</small></button>
                    <button type="button" className="ent-rate" data-rate="easy" onClick={() => rateCard("easy")}>Fácil<small>2</small></button>
                  </>
                )}
              </div>
            </>
          ) : (
            <>
              <div className="vt-answer ent-input">
                {answerPrefixOf(card.tense) && <span className="vt-prefix" lang="es">{answerPrefixOf(card.tense)}</span>}
                <input
                  ref={input} value={typed} onChange={(event) => !result && setTyped(event.target.value)} readOnly={Boolean(result)}
                  aria-label={`${card.verb}, ${tenseInfo!.label}${card.pronoun !== "-" ? `, ${pronounLabel(card.tense, card.pronoun)}` : ""}`}
                  lang="es" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} enterKeyHint="go"
                  placeholder={listening ? "Te escucho…" : "Escribe la forma"} size={8}
                />
                {canListen && (
                  <button type="button" className="vt-mic" data-on={listening || undefined} onClick={listen} disabled={Boolean(result)} aria-pressed={listening} aria-label={listening ? "Te escucho…" : "Responder hablando"} title="Responder hablando">
                    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 15a3.5 3.5 0 0 0 3.5-3.5v-6a3.5 3.5 0 1 0-7 0v6A3.5 3.5 0 0 0 12 15Zm6-3.5a1 1 0 1 0-2 0 4 4 0 0 1-8 0 1 1 0 1 0-2 0 6 6 0 0 0 5 5.91V20H8.5a1 1 0 1 0 0 2h7a1 1 0 1 0 0-2H13v-2.59a6 6 0 0 0 5-5.91Z"/></svg>
                  </button>
                )}
              </div>
              {canListen && !result && !listening && !micNote && <p className="vt-hint">Escribe la forma o toca el micrófono y dila en voz alta.</p>}
              {micNote && !result && <p className="vt-mic-note" role="status">{micNote}</p>}
              <div className="vt-feedback" aria-live="polite">
                {result && <Feedback card={card} result={result} typed={typed} heard={heard} strict={settings.strictAccents} />}
              </div>
              <div className="ent-actions">
                {result && settings.audio && canSpeakAloud && <AudioButton onClick={() => speak(spoken(card, result.expected), settings.dialect)} />}
                {!result && <button type="button" className="vt-ghost" onClick={() => submit(undefined, true)}>No lo sé</button>}
                <button type="submit" className="vt-primary">{result ? "Siguiente ↵" : "Comprobar"}</button>
              </div>
            </>
          )}
        </form>
      )}

      {last && (
        <div className="ent-last" role="status">
          <span>
            <b lang="es">{last.card.verb}</b> · {PRACTICE_TENSE.get(last.card.tense)!.short}{last.card.pronoun !== "-" ? ` · ${pronounLabel(last.card.tense, last.card.pronoun)}` : ""}:
            {" "}<em data-rate={last.rating}>{last.rating === "easy" ? "Fácil" : "Difícil"}</em>
          </span>
          <span className="ent-last-actions">
            <button type="button" className="vt-link" onClick={() => correctLast(last.rating === "easy" ? "hard" : "easy")}>Cambiar a {last.rating === "easy" ? "Difícil" : "Fácil"}</button>
            <button type="button" className="vt-link" onClick={undo}>Deshacer</button>
          </span>
        </div>
      )}
      {!pro && settings.tenses.every((tense) => !PRACTICE_TENSE.get(tense)!.pro) && <p className="ent-free-note">Versión gratis: presente e indefinido con los 100 verbos más usados.</p>}

      {theoryOpen && card && theoryTense && (
        <TheorySheet card={card} tense={theoryTense} vosotros={settings.pronouns.includes("vosotros")} onClose={() => { setTheoryOpen(false); if (settings.mode === "written") window.setTimeout(() => input.current?.focus(), 30); }} />
      )}
    </section>
  );
}

function Feedback({ card, result, typed, heard, strict }: { card: Card; result: Checked; typed: string; heard: boolean; strict: boolean }) {
  const prefix = answerPrefixOf(card.tense);
  if (result.verdict === "correct") return <p className="vt-ok"><span className="vt-ok-icon" aria-hidden="true">✓</span>¡Bien!</p>;
  return (
    <>
      {heard && typed && <p className="vt-heard">Escuché: <s lang="es">{typed}</s></p>}
      <p className="vt-bad">
        {result.verdict === "accent" ? (strict ? "Casi: falta o sobra una tilde." : "Bien, pero ojo con la tilde:") : result.verdict === "empty" ? "La respuesta es:" : "No es así."}
      </p>
      {result.verdict !== "empty" && typed.trim() && !heard && <p className="ent-typed">Escribiste: <s lang="es">{typed.trim()}</s></p>}
      <p className="vt-expected" lang="es">
        {prefix && `${prefix} `}
        {diffMarks(typed.trim().toLowerCase(), result.expected).map((part, index) => part.miss ? <mark key={index}>{part.text}</mark> : <span key={index}>{part.text}</span>)}
      </p>
      <a className="vt-link" href={verbPath(card.verb)} target="_blank" rel="noopener">Ver toda la conjugación de {card.verb} ↗</a>
    </>
  );
}

function AudioButton({ onClick, label = "Escuchar" }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" className="ent-audio" onClick={onClick} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M11 5 6 9H3v6h3l5 4V5Zm5.5 7a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4Zm-2.5-9v2.06a7 7 0 0 1 0 13.88V21a9 9 0 0 0 0-18Z"/></svg>
    </button>
  );
}

function TheorySheet({ card, tense, vosotros, onClose }: { card: Card; tense: Exclude<TenseKey, "subjImperfectoSe">; vosotros: boolean; onClose: () => void }) {
  const theory = THEORY[tense];
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return createPortal(
    <div className="vt-sheet-wrap" onClick={onClose}>
      <div className="vt-sheet" data-mood={moodOf(tense) as Mood} role="dialog" aria-modal="true" aria-labelledby="ent-sheet-title" lang="es" onClick={(event) => event.stopPropagation()}>
        <div className="vt-sheet-grip" aria-hidden="true" />
        <button type="button" className="vt-sheet-close" onClick={onClose} aria-label="Cerrar">×</button>
        <p className="vt-sheet-kicker">Teoría</p>
        <h2 id="ent-sheet-title" className="vt-h">{tenseLabel(tense)}</h2>
        <table className="vt-theory-table">
          <caption>{card.verb}</caption>
          <tbody>
            {theoryRows(card.verb, tense, vosotros).map((row) => (
              <tr key={row.person} data-vos={row.vos || undefined}><th scope="row">{row.person}</th><td>{row.form}</td></tr>
            ))}
          </tbody>
        </table>
        <h3 className="vt-h3">Cuándo se usa</h3>
        <p className="vt-theory-p">{theory.use}</p>
        <h3 className="vt-h3">Cómo se forma</h3>
        <p className="vt-theory-p">{theory.form}</p>
        {theory.endings && <ul className="vt-endings">{theory.endings.map((line) => <li key={line}>{line}</li>)}</ul>}
        <p className="vt-theory-vos"><b>Vos</b> {theory.vos}</p>
        <button type="button" className="vt-primary vt-sheet-back" onClick={onClose}>Volver a la pregunta</button>
      </div>
    </div>,
    document.body,
  );
}

// ── Verbos (dictionary: reading never changes progress) ──

const plainText = (text: string) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function Dictionary({ state, settings, updateSettings, canSpeakAloud, pro }: {
  state: TrainerState; settings: TrainerSettings; updateSettings: (patch: Partial<TrainerSettings>) => void; canSpeakAloud: boolean; pro: boolean;
}) {
  const [query, setQuery] = useState("");
  const [verb, setVerb] = useState<string | null>(null);
  const results = useMemo(() => {
    const q = plainText(query.trim());
    const all = VERBS_BY_FREQUENCY.filter(isDrillable);
    if (!q) return all.slice(0, 40);
    const hits = all.filter((item) => plainText(item).includes(q) || plainText(VERB_GLOSS[item] ?? "").includes(q));
    return hits.sort((a, b) => Number(!plainText(a).startsWith(q)) - Number(!plainText(b).startsWith(q))).slice(0, 60);
  }, [query]);
  const excludedVerbs = new Set(settings.excludedVerbs);

  if (verb) return <VerbDetail verb={verb} state={state} settings={settings} updateSettings={updateSettings} canSpeakAloud={canSpeakAloud} pro={pro} onBack={() => setVerb(null)} />;
  return (
    <section className="vt-panel ent-dict" aria-labelledby="ent-dict-title">
      <h2 id="ent-dict-title" className="vt-h">Verbos</h2>
      <label className="ent-search">
        <span className="vt-sr">Buscar un verbo</span>
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Busca un verbo (tener, to eat…)" lang="es" autoComplete="off" autoCapitalize="off" spellCheck={false} />
      </label>
      <p className="ent-meta">{query.trim() ? `${results.length} resultados` : "Los 40 más usados. Busca entre más de 1.200 verbos."}</p>
      <ul className="ent-verb-list">
        {results.map((item) => (
          <li key={item}>
            <button type="button" onClick={() => setVerb(item)}>
              <b lang="es">{item}</b>
              {VERB_GLOSS[item] && <span lang="en">{VERB_GLOSS[item]}</span>}
              <small>#{frequencyRank(item)} · {verbType(item) === "irregular" ? "irregular" : "regular"}{excludedVerbs.has(item) ? " · excluido" : ""}</small>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function VerbDetail({ verb, state, settings, updateSettings, canSpeakAloud, pro, onBack }: {
  verb: string; state: TrainerState; settings: TrainerSettings; updateSettings: (patch: Partial<TrainerSettings>) => void; canSpeakAloud: boolean; pro: boolean; onBack: () => void;
}) {
  const cj = conjugationOf(verb);
  const excluded = settings.excludedVerbs.includes(verb);
  const excludedCards = new Set(settings.excludedCards);
  // The dictionary shows every person (vos and vosotros included), whatever is being practised.
  const pronouns = PRONOUNS;
  const toggleVerb = () => updateSettings({ excludedVerbs: excluded ? settings.excludedVerbs.filter((item) => item !== verb) : [...settings.excludedVerbs, verb] });
  const toggleCard = (key: string) => updateSettings({ excludedCards: excludedCards.has(key) ? settings.excludedCards.filter((item) => item !== key) : [...settings.excludedCards, key] });
  const statusFor = (card: Card) => statusOf(state.records[keyOf(card)] ? unpack(state.records[keyOf(card)]) : null);
  const rank = frequencyRank(verb);
  const freeVerb = rank <= FREE_FREQUENCY_MAX;

  return (
    <section className="vt-panel ent-dict ent-detail" aria-labelledby="ent-verb-title">
      <button type="button" className="vt-link" onClick={onBack}>← Todos los verbos</button>
      <div className="ent-detail-head">
        <div>
          <h2 id="ent-verb-title" className="ent-verb" lang="es">{verb}</h2>
          {VERB_GLOSS[verb] && <p className="ent-gloss" lang="en">{VERB_GLOSS[verb]}</p>}
          <p className="ent-tags">
            <span>-{terminationOf(verb)}</span>
            <span data-irregular={verbType(verb) === "irregular" || undefined}>{verbType(verb)}</span>
            <span>#{rank} en frecuencia</span>
            <span>Gerundio: <b lang="es">{cj.gerund}</b></span>
            <span>Participio: <b lang="es">{cj.participle}</b></span>
          </p>
        </div>
        {canSpeakAloud && settings.audio && <AudioButton label={`Escuchar ${verb}`} onClick={() => speak(verb, settings.dialect)} />}
      </div>
      <div className="ent-detail-actions">
        <button type="button" className={excluded ? "vt-primary" : "vt-ghost"} onClick={toggleVerb}>{excluded ? "Volver a practicar este verbo" : "No practicar este verbo"}</button>
        <a className="vt-link" href={verbPath(verb)} target="_blank" rel="noopener">Página completa de {verb} ↗</a>
      </div>
      {!pro && !freeVerb && <p className="vt-notice">Este verbo está fuera de los 100 más usados: se practica con SpanishCue PRO. Las tablas se pueden consultar gratis.</p>}
      <p className="ent-legend">
        <span data-status="new">Nueva</span><span data-status="learning">Aprendiendo</span><span data-status="difficult">Difícil</span><span data-status="mastered">Dominada</span>
        <span className="ent-legend-irr">negrita = irregular</span> · toca ⊘ para excluir una forma
      </p>
      <div className="ent-tables">
        {PRACTICE_TENSES.filter((tense) => !isNonPersonal(tense.key)).map((tense) => (
          <table key={tense.key} className="ent-table" data-mood={tense.mood}>
            <caption>{tense.label}{tense.pro && !pro ? " · PRO" : ""}</caption>
            <tbody>
              {pronouns.filter((pronoun) => validPronoun(tense.key, pronoun.key)).map((pronoun) => {
                const card: Card = { verb, tense: tense.key, pronoun: pronoun.key };
                const key = keyOf(card);
                const answer = answersFor(card)[0] ?? "";
                const off = excludedCards.has(key);
                return (
                  <tr key={pronoun.key} data-off={off || undefined}>
                    <th scope="row">{pronounLabel(tense.key, pronoun.key)}</th>
                    <td lang="es">
                      <span className="ent-dot" data-status={statusFor(card)} title={STATUS_LABEL[statusFor(card)]} />
                      {canSpeakAloud && settings.audio
                        ? <button type="button" className="ent-form-btn" data-irregular={isIrregularForm(card) || undefined} onClick={() => speak(spoken(card, answer), settings.dialect)}>{fullAnswer(card, answer)}</button>
                        : <span className="ent-form-btn" data-irregular={isIrregularForm(card) || undefined}>{fullAnswer(card, answer)}</span>}
                    </td>
                    <td className="ent-x"><button type="button" aria-pressed={off} onClick={() => toggleCard(key)} aria-label={off ? `Volver a practicar ${answer}` : `No practicar ${answer}`} title={off ? "Volver a practicar" : "No practicar esta forma"}>⊘</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ))}
      </div>
    </section>
  );
}

// ── Progreso ──

function Progress({ state, settings }: { state: TrainerState; settings: TrainerSettings }) {
  const stats = useMemo(() => statsFor(state), [state]);
  const goal = daily(state, settings.dailyGoal);
  const maxDay = Math.max(settings.dailyGoal, ...stats.lastDays.map((day) => day.count));
  if (!stats.total) {
    return (
      <section className="vt-panel ent-progress">
        <h2 className="vt-h">Tu progreso</h2>
        <p className="vt-empty">Aquí verás tu meta diaria, tu racha, las formas que ya dominas y las que te cuestan. Se guarda en este navegador, sin cuenta.</p>
      </section>
    );
  }
  const recent = [...state.history].reverse().slice(0, 12);
  return (
    <section className="vt-panel ent-progress" aria-labelledby="ent-progress-title">
      <h2 id="ent-progress-title" className="vt-h">Tu progreso</h2>
      <div className="vt-tiles ent-tiles">
        <div><b>{goal.done}/{goal.goal}</b><span>hoy ({goal.percent} %)</span></div>
        <div><b>{stats.streak}</b><span>{stats.streak === 1 ? "día de racha" : "días de racha"} (mejor: {stats.bestStreak})</span></div>
        <div><b>{stats.total}</b><span>ejercicios en total</span></div>
        <div><b>{stats.mastered}</b><span>formas dominadas</span></div>
        <div><b>{stats.accuracy === null ? "—" : `${stats.accuracy} %`}</b><span>aciertos al escribir ({stats.correct}/{stats.correct + stats.incorrect})</span></div>
        <div><b>{stats.easyShare === null ? "—" : `${stats.easyShare} %`}</b><span>marcadas Fácil ({stats.easy} fácil · {stats.hard} difícil)</span></div>
        <div><b>{stats.verbs}</b><span>verbos practicados</span></div>
        <div><b>{stats.forms}</b><span>formas practicadas ({stats.learning} aprendiendo · {stats.difficult} difíciles)</span></div>
      </div>

      <h3 className="vt-h3">Últimos 14 días</h3>
      <div className="ent-days" role="img" aria-label="Ejercicios por día en los últimos 14 días">
        {stats.lastDays.map((day) => (
          <span key={day.day} title={`${day.day}: ${day.count}`} data-goal={day.goal || undefined}>
            <i style={{ height: `${Math.round((day.count / maxDay) * 100)}%` }} />
            <small>{Number(day.day.slice(-2))}</small>
          </span>
        ))}
      </div>

      <Buckets title="Por tiempo" items={stats.byTense} />
      <Buckets title="Por persona" items={stats.byPronoun} />
      <Buckets title="Regulares e irregulares" items={stats.byType} />

      {stats.hardestVerbs.length > 0 && (
        <>
          <h3 className="vt-h3">Los verbos que más te cuestan</h3>
          <p className="vt-weak">{stats.hardestVerbs.map((item, index) => (
            <span key={item.verb}>{index > 0 && ", "}<a href={verbPath(item.verb)}>{item.verb}</a> ({item.hard})</span>
          ))}</p>
        </>
      )}

      <h3 className="vt-h3">Últimos ejercicios</h3>
      <ul className="ent-history">
        {recent.map((event) => {
          const card = cardOf(event.k);
          if (!card) return null;
          return (
            <li key={`${event.t}-${event.k}`}>
              <span lang="es"><b>{card.verb}</b> · {PRACTICE_TENSE.get(card.tense)!.short}{card.pronoun !== "-" ? ` · ${pronounLabel(card.tense, card.pronoun as CardPronoun)}` : ""}</span>
              <span>{event.m === "written" ? (event.v === "correct" ? "✓ escrita" : event.v === "accent" ? "tilde" : "✗ escrita") : "tarjeta"}</span>
              <em data-rate={event.r}>{event.r === "easy" ? "Fácil" : "Difícil"}</em>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Buckets({ title, items }: { title: string; items: { key: string; label: string; forms: number; mastered: number; correct: number; evaluated: number; easy: number; hard: number }[] }) {
  if (!items.length) return null;
  return (
    <>
      <h3 className="vt-h3">{title}</h3>
      <ul className="vt-bars ent-bars">
        {items.map((item) => {
          const share = item.easy + item.hard ? Math.round((item.easy / (item.easy + item.hard)) * 100) : 0;
          return (
            <li key={item.key}>
              <span lang="es">{item.label}</span>
              <i aria-hidden="true"><em style={{ width: `${share}%` }} data-low={share < 60 || undefined} /></i>
              <b>{share} %</b>
              <small>{item.forms} formas · {item.mastered} dominadas</small>
            </li>
          );
        })}
      </ul>
    </>
  );
}

// ── Ajustes ──

function SettingsPanel({ settings, updateSettings, pro, via, onLocked, canSpeakAloud }: {
  settings: TrainerSettings; updateSettings: (patch: Partial<TrainerSettings> | ((current: TrainerSettings) => TrainerSettings)) => void;
  pro: boolean; via: "pro" | "pase" | "free"; onLocked: (what: string) => void; canSpeakAloud: boolean;
}) {
  const [listText, setListText] = useState(settings.list.join(", "));
  const [copied, setCopied] = useState(false);
  const parsed = useMemo(() => parseList(listText), [listText]);
  const dialectPronouns = DIALECT.get(settings.dialect)!.pronouns;
  const pool = useMemo(() => poolFor(settings), [settings]);

  const toggle = <T extends string>(list: T[], value: T) => (list.includes(value) ? (list.length > 1 ? list.filter((item) => item !== value) : list) : [...list, value]);
  const toggleTense = (key: PracticeTense) => {
    const info = PRACTICE_TENSE.get(key)!;
    if (info.pro && !pro) { onLocked(info.label); return; }
    updateSettings((current) => ({ ...current, tenses: PRACTICE_TENSES.map((tense) => tense.key).filter((item) => toggle(current.tenses, key).includes(item)) }));
  };
  const chooseFrequency = (value: number) => {
    if (!pro && (value === 0 || value > FREE_FREQUENCY_MAX)) { onLocked(value ? `Los ${value} verbos más usados` : "Todos los verbos"); return; }
    updateSettings({ frequency: value, useList: false });
  };
  const saveList = () => {
    const verbs = pro ? parsed.verbs : parsed.verbs.slice(0, FREE_LIST_MAX);
    updateSettings({ list: verbs, useList: verbs.length > 0 });
  };
  const copyLink = async () => {
    const url = `${window.location.origin}${TRAINER_PATH}?${linkQuery(settings)}`;
    try { await navigator.clipboard.writeText(url); setCopied(true); window.setTimeout(() => setCopied(false), 2200); } catch { window.prompt("Copia este enlace:", url); }
  };

  return (
    <section className="vt-panel ent-settings" aria-labelledby="ent-settings-title">
      <h2 id="ent-settings-title" className="vt-h">Ajustes</h2>
      <p className="ent-meta">{poolSize(pool).toLocaleString("es")} formas en juego con estos filtros. Cambiar un filtro no borra tu progreso.</p>
      {pro && <p className="vt-pro-on">{via === "pase" ? "Tu pase de alumno abre todos los tiempos y verbos." : "SpanishCue PRO: todos los tiempos y los verbos abiertos."}</p>}

      <Group title="Variante del español">
        <div className="ent-options">
          {DIALECTS.map((dialect) => (
            <button type="button" key={dialect.key} className="vt-set" role="radio" aria-checked={settings.dialect === dialect.key} onClick={() => updateSettings((current) => withDialect(current, dialect.key))}>
              <b>{dialect.label}</b><small lang="es">{dialect.note}</small>
            </button>
          ))}
        </div>
      </Group>

      <Group title="Tiempos verbales">
        <div className="vt-moods">
          {PRACTICE_MOODS.map((mood) => (
            <div className="vt-mood" key={mood} data-mood={mood}>
              <span className="vt-mood-name">{MOOD_NAMES[mood]}</span>
              <div className="vt-chips">
                {PRACTICE_TENSES.filter((tense) => tense.mood === mood).map((tense) => {
                  const lockedTense = tense.pro && !pro;
                  return (
                    <button type="button" key={tense.key} className="vt-chip" aria-pressed={settings.tenses.includes(tense.key)} data-locked={lockedTense || undefined} onClick={() => toggleTense(tense.key)}>
                      {lockedTense && <span aria-hidden="true" className="vt-lock">🔒</span>}{tense.short}{lockedTense && <span className="vt-sr"> (PRO)</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Group>

      <Group title="Personas">
        <div className="vt-chips">
          {PRONOUNS.map((pronoun) => {
            const native = dialectPronouns.includes(pronoun.key);
            return (
              <button type="button" key={pronoun.key} className="vt-chip" data-extra={!native || undefined} aria-pressed={settings.pronouns.includes(pronoun.key)} onClick={() => updateSettings((current) => ({ ...current, pronouns: PRONOUNS.map((item) => item.key).filter((item) => toggle(current.pronouns, pronoun.key as PronounKey).includes(item)) }))}>
                {pronoun.label}{!native && <small> · otra variante</small>}
              </button>
            );
          })}
        </div>
      </Group>

      <Group title="Verbos">
        <p className="ent-sub">Los más usados</p>
        <div className="vt-length ent-freq" role="radiogroup" aria-label="Cantidad de verbos">
          {FREQUENCY_LIMITS.map((value) => {
            const lockedValue = !pro && (value === 0 || value > FREE_FREQUENCY_MAX);
            return (
              <button type="button" role="radio" key={value} aria-checked={!settings.useList && settings.frequency === value} data-locked={lockedValue || undefined} onClick={() => chooseFrequency(value)}>
                {lockedValue && "🔒 "}{value || "Todos"}
              </button>
            );
          })}
        </div>
        <div className="ent-row">
          <span className="ent-sub">Terminación</span>
          <div className="vt-chips">
            {(["ar", "er", "ir"] as const).map((value) => (
              <button type="button" key={value} className="vt-chip" aria-pressed={settings.terminations.includes(value)} onClick={() => updateSettings((current) => ({ ...current, terminations: toggle(current.terminations, value) }))}>-{value}</button>
            ))}
          </div>
        </div>
        <div className="ent-row">
          <span className="ent-sub">Tipo</span>
          <div className="vt-chips">
            {(["regular", "irregular"] as const).map((value) => (
              <button type="button" key={value} className="vt-chip" aria-pressed={settings.types.includes(value)} onClick={() => updateSettings((current) => ({ ...current, types: toggle(current.types, value) }))}>{value === "regular" ? "Regulares" : "Irregulares"}</button>
            ))}
          </div>
        </div>
        <div className="vt-list">
          <label htmlFor="ent-list" className="ent-sub">Mi lista (reemplaza «los más usados» mientras esté activa)</label>
          <textarea id="ent-list" rows={2} lang="es" spellCheck={false} autoCapitalize="off" placeholder="tener, pedir, dormir, conducir…" value={listText} onChange={(event) => setListText(event.target.value)} />
          <small>
            {parsed.verbs.length} {parsed.verbs.length === 1 ? "verbo" : "verbos"}
            {!pro && parsed.verbs.length > FREE_LIST_MAX && ` · gratis se practican los primeros ${FREE_LIST_MAX}`}
            {parsed.unknown.length > 0 && ` · no reconocidos: ${parsed.unknown.slice(0, 5).join(", ")}`}
          </small>
          <div className="ent-row">
            <button type="button" className="vt-ghost" onClick={saveList} disabled={!parsed.verbs.length}>Usar mi lista</button>
            {settings.useList && <button type="button" className="vt-link" onClick={() => updateSettings({ useList: false })}>Volver a los más usados</button>}
          </div>
        </div>
      </Group>

      <Group title="Práctica">
        <div className="ent-row">
          <span className="ent-sub">Modo</span>
          <div className="vt-length" role="radiogroup" aria-label="Modo">
            <button type="button" role="radio" aria-checked={settings.mode === "flashcard"} onClick={() => updateSettings({ mode: "flashcard" })}>Tarjetas (Difícil / Fácil)</button>
            <button type="button" role="radio" aria-checked={settings.mode === "written"} onClick={() => updateSettings({ mode: "written" })}>Escribir o decir</button>
          </div>
        </div>
        <div className="ent-row">
          <span className="ent-sub">Meta diaria</span>
          <div className="vt-length" role="radiogroup" aria-label="Meta diaria">
            {DAILY_GOALS.map((value) => <button type="button" role="radio" key={value} aria-checked={settings.dailyGoal === value} onClick={() => updateSettings({ dailyGoal: value })}>{value}</button>)}
          </div>
        </div>
        <div className="vt-options">
          <label className="vt-switch"><input type="checkbox" checked={settings.strictAccents} onChange={(event) => updateSettings({ strictAccents: event.target.checked })} /> <span>Las tildes cuentan</span></label>
          {canSpeakAloud && <label className="vt-switch"><input type="checkbox" checked={settings.audio} onChange={(event) => updateSettings({ audio: event.target.checked })} /> <span>Audio</span></label>}
          {canSpeakAloud && settings.audio && <label className="vt-switch"><input type="checkbox" checked={settings.autoAudio} onChange={(event) => updateSettings({ autoAudio: event.target.checked })} /> <span>Leer la respuesta al mostrarla</span></label>}
        </div>
      </Group>

      <Group title="Excluidos">
        {settings.excludedVerbs.length + settings.excludedCards.length === 0 ? (
          <p className="ent-sub">Nada excluido. Puedes excluir un verbo o una forma desde la tarjeta (⋯) o desde Verbos.</p>
        ) : (
          <ul className="ent-excluded">
            {settings.excludedVerbs.map((verb) => (
              <li key={verb}><span lang="es"><b>{verb}</b> (todo el verbo)</span><button type="button" className="vt-link" onClick={() => updateSettings({ excludedVerbs: settings.excludedVerbs.filter((item) => item !== verb) })}>Volver a practicar</button></li>
            ))}
            {settings.excludedCards.map((key) => {
              const card = cardOf(key);
              if (!card) return null;
              return (
                <li key={key}>
                  <span lang="es"><b>{fullAnswer(card, answersFor(card)[0] ?? "")}</b> · {card.verb} · {PRACTICE_TENSE.get(card.tense)!.short}{card.pronoun !== "-" ? ` · ${pronounLabel(card.tense, card.pronoun)}` : ""}</span>
                  <button type="button" className="vt-link" onClick={() => updateSettings({ excludedCards: settings.excludedCards.filter((item) => item !== key) })}>Volver a practicar</button>
                </li>
              );
            })}
          </ul>
        )}
      </Group>

      <div className="vt-actions">
        <button type="button" className="vt-ghost" onClick={copyLink}>{copied ? "Enlace copiado ✓" : "Copiar enlace para tus alumnos"}</button>
      </div>
    </section>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="ent-group">
      <legend className="vt-label">{title}</legend>
      {children}
    </fieldset>
  );
}

function ProNote({ what, onClose, compact }: { what?: string; onClose?: () => void; compact?: boolean }) {
  const promo = promoWeekActive();
  const href = promo || !DISCOUNT_10_OFFERED ? "/pricing?from=entrenador-verbos" : `/acceso?oferta=descuento10&returnTo=${encodeURIComponent(TRAINER_PATH)}`;
  const label = promo ? "Probar PRO 10 días por US$0,99" : DISCOUNT_10_OFFERED ? `Obtener ${DISCOUNT_10_PERCENT} % de descuento en el primer mes` : "Ver SpanishCue PRO";
  if (compact) {
    return (
      <aside className="ent-pro-strip" aria-label="SpanishCue PRO">
        <span><b>PRO</b> abre los 18 tiempos y formas, más de 1.200 verbos y listas sin límite.</span>
        <a className="vt-link" href={href}>{label} →</a>
      </aside>
    );
  }
  return (
    <aside className="vt-pro" aria-label="SpanishCue PRO">
      {onClose && <button type="button" className="vt-pro-close" onClick={onClose} aria-label="Cerrar">×</button>}
      <p className="vt-pro-kicker">SpanishCue PRO</p>
      <p className="vt-pro-title">{what ? `${what} es parte de PRO` : "Practica todos los tiempos y más de 1.200 verbos"}</p>
      <ul>
        <li>Imperfecto, futuro, condicional, subjuntivo, imperativo, compuestos, gerundio y participio</li>
        <li>Todos los verbos del diccionario y listas sin límite</li>
        <li>Además, toda la biblioteca de clases listas para dar</li>
      </ul>
      <div className="vt-pro-cta"><a className="vt-primary" href={href}>{label}</a></div>
      <p className="vt-pro-student">¿Eres alumno? Si tu profe tiene SpanishCue PRO, abre su enlace de alumno y aquí tendrás todo abierto.</p>
    </aside>
  );
}
