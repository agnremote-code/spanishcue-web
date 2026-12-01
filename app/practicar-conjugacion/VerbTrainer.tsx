"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { verbPath, verbSlug } from "../conjugacion/verbos";
import { TRAINER_COPY, VERB_GLOSS, type TrainerCopy, type TrainerLocale } from "./copy";
import { THEORY } from "./theory";
import { promoWeekActive } from "../promo-config";
import {
  DEFAULT_SETTINGS, DRILL_TENSES, FREE_LIST_LIMIT, ROUND_LENGTHS, TENSE_BY_KEY, TRAINER_ACCESS_PATH,
  TRAINER_PATH, TRAINER_PATH_EN, TRAINER_STORAGE_KEY, VERB_SETS, VERB_TOTAL, formatCount, allowedSettings, answerPrefix, cardKey, checkAnswer, checkSpoken, diffMarks,
  dueCards, emptyMemory, theoryRows, nextCard, parseMemory, parseVerbList, personLabel, poolOf, remember, settingsFromQuery,
  shareQuery, statsOf, tenseRow, verbsForSet, type Card, type Memory, type Mood, type Result, type Settings,
} from "./drill";
import type { TenseKey } from "../conjugacion/engine";

type Screen = "setup" | "drill" | "summary";
type Miss = { card: Card; typed: string; expected: string };
type Round = { done: number; right: number; combo: number; bestCombo: number; misses: Miss[]; startedAt: number };
type Retry = { card: Card; wait: number };

const MOODS: Mood[] = ["indicativo", "compuesto", "subjuntivo", "imperativo"];
/** Web Speech API recognizer: Chrome, Edge, Safari (macOS and iOS). Firefox has none, and the mic button hides. */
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
const newRound = (startedAt = 0): Round => ({ done: 0, right: 0, combo: 0, bestCombo: 0, misses: [], startedAt });

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function loadMemory(): Memory {
  try { return parseMemory(window.localStorage.getItem(TRAINER_STORAGE_KEY)); } catch { return emptyMemory(); }
}
function saveMemory(memory: Memory) {
  try { window.localStorage.setItem(TRAINER_STORAGE_KEY, JSON.stringify(memory)); } catch { /* private mode: progress lives for this visit only */ }
}

/** Tense and set names in the interface language. */
const tenseName = (t: TrainerCopy, key: TenseKey) => t.tense?.[key] ?? TENSE_BY_KEY.get(key)!;
const setName = (t: TrainerCopy, key: Settings["set"]) => t.sets?.[key] ?? VERB_SETS.find((set) => set.key === key)!;

export default function VerbTrainer({ locale = "es" }: { locale?: TrainerLocale }) {
  const t = TRAINER_COPY[locale];
  const en = locale === "en";
  const verbHref = (verb: string) => (en ? `/spanish-verbs/${encodeURIComponent(verbSlug(verb))}` : verbPath(verb));
  const [pro, setPro] = useState(false);
  const [via, setVia] = useState<"pro" | "pase" | "free">("free");
  const [memory, setMemory] = useState<Memory>(emptyMemory);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [listText, setListText] = useState("");
  const [screen, setScreen] = useState<Screen>("setup");
  const [card, setCard] = useState<Card | null>(null);
  const [typed, setTyped] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [round, setRound] = useState<Round>(newRound);
  const [lockedHint, setLockedHint] = useState("");
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState(false);
  const retry = useRef<Retry[]>([]);
  const recent = useRef<string[]>([]);
  const queue = useRef<Card[] | null>(null);
  const roundLength = useRef(0);
  const input = useRef<HTMLInputElement>(null);
  const advanceTimer = useRef<number | undefined>(undefined);
  const doneRef = useRef(0);
  const memoryRef = useRef(memory);
  const [theoryOpen, setTheoryOpen] = useState(false);
  /** Opening the theory before answering is help: the card then comes back like a miss. */
  const peeked = useRef(false);
  // false on the server and during hydration, then the browser's real answer.
  const canSpeak = useSyncExternalStore(noSubscribe, () => Boolean(recognizerClass()), () => false);
  const [listening, setListening] = useState(false);
  const [micNote, setMicNote] = useState("");
  const [spoken, setSpoken] = useState(false);
  const recognizer = useRef<Recognizer | null>(null);
  useEffect(() => () => recognizer.current?.abort(), []);
  const [limit, setLimit] = useState(0);
  const [endedAt, setEndedAt] = useState(0);

  // Saved progress and settings, then a shared link's choices on top.
  useEffect(() => { memoryRef.current = memory; }, [memory]);

  useEffect(() => {
    const init = () => {
      const saved = loadMemory();
      setMemory(saved);
      const fromQuery = window.location.search ? settingsFromQuery(new URLSearchParams(window.location.search), saved.settings ?? DEFAULT_SETTINGS) : null;
      const start = fromQuery ?? saved.settings ?? DEFAULT_SETTINGS;
      const { settings: allowed } = allowedSettings(start, false);
      setSettings(allowed);
      setListText(start.list.join(", "));
      fetch(TRAINER_ACCESS_PATH, { credentials: "same-origin" })
        .then((response) => (response.ok ? (response.json() as Promise<{ pro?: boolean; via?: "pro" | "pase" | "free" }>) : null))
        .then((data: { pro?: boolean; via?: "pro" | "pase" | "free" } | null) => {
          if (!alive || !data?.pro) {
            if (alive && fromQuery) {
              const { removed } = allowedSettings(fromQuery, false);
              if (removed.length) setNotice(t.linkRemoved(removed.map((key) => tenseName(t, key).short).join(", ")));
            }
            return;
          }
          setPro(true);
          setVia(data.via ?? "pro");
          setSettings(allowedSettings(start, true).settings);
        })
        .catch(() => { /* offline or blocked: the free trainer keeps working */ });
    };
    let alive = true;
    init();
    return () => { alive = false; };
  }, [t]);

  useEffect(() => () => window.clearTimeout(advanceTimer.current), []);

  const commitMemory = useCallback((next: Memory) => {
    setMemory(next);
    saveMemory(next);
  }, []);

  const stats = useMemo(() => statsOf(memory), [memory]);
  const pool = useMemo(() => poolOf(settings), [settings]);
  const dueHere = useMemo(() => dueCards(memory, pool).length, [memory, pool]);
  const parsedList = useMemo(() => parseVerbList(listText), [listText]);

  const updateSettings = (patch: Partial<Settings>) => setSettings((current) => ({ ...current, ...patch }));

  const toggleTense = (key: TenseKey) => {
    const tense = TENSE_BY_KEY.get(key);
    if (tense?.pro && !pro) { setLockedHint(tenseName(t, key).label); return; }
    setSettings((current) => {
      const has = current.tenses.includes(key);
      const tenses = has ? current.tenses.filter((item) => item !== key) : [...current.tenses, key];
      return { ...current, tenses: tenses.length ? DRILL_TENSES.map((item) => item.key).filter((item) => tenses.includes(item)) : current.tenses };
    });
  };

  const chooseSet = (key: Settings["set"]) => {
    const set = VERB_SETS.find((item) => item.key === key);
    if (set?.pro && !pro) { setLockedHint(setName(t, key).label); return; }
    updateSettings({ set: key });
  };

  const pick = useCallback((mem: Memory): Card | null => {
    if (queue.current) return queue.current.shift() ?? null;
    const ready = retry.current.findIndex((item) => item.wait <= 0);
    if (ready >= 0) return retry.current.splice(ready, 1)[0].card;
    return nextCard(mem, pool, recent.current);
  }, [pool]);

  const show = useCallback((next: Card | null) => {
    recognizer.current?.abort();
    setCard(next);
    setTyped("");
    setResult(null);
    setSpoken(false);
    setMicNote("");
    setTheoryOpen(false);
    peeked.current = false;
    if (next) {
      recent.current = [cardKey(next), ...recent.current].slice(0, 6);
      window.setTimeout(() => input.current?.focus(), 30);
    }
  }, []);

  const start = (cards?: Card[]) => {
    let active = settings;
    if (settings.set === "lista") {
      const limited = pro ? parsedList.verbs : parsedList.verbs.slice(0, FREE_LIST_LIMIT);
      if (!limited.length) { setNotice(t.emptyList); return; }
      active = { ...settings, list: limited };
      setSettings(active);
    }
    if (!cards && !verbsForSet(active.set, active.list).length) { setNotice(t.emptyPool); return; }
    setNotice("");
    setLockedHint("");
    queue.current = cards ? shuffle(cards) : null;
    roundLength.current = cards ? 0 : active.length;
    setLimit(roundLength.current);
    doneRef.current = 0;
    retry.current = [];
    recent.current = [];
    const saved = { ...memory, settings: active };
    commitMemory(saved);
    setRound(newRound(Date.now()));
    setScreen("drill");
    show(cards ? queue.current!.shift() ?? null : nextCard(saved, poolOf(active), []));
  };

  const toSummary = useCallback(() => {
    window.clearTimeout(advanceTimer.current);
    recognizer.current?.abort();
    setEndedAt(Date.now());
    setScreen("summary");
    setCard(null);
  }, []);
  const finish = toSummary;

  const advance = useCallback(() => {
    window.clearTimeout(advanceTimer.current);
    retry.current.forEach((item) => { item.wait -= 1; });
    const finished = queue.current ? !queue.current.length : roundLength.current > 0 && doneRef.current >= roundLength.current;
    if (finished) { toSummary(); return; }
    show(pick(memoryRef.current));
  }, [pick, show, toSummary]);

  const submit = (event?: FormEvent, giveUp = false, voice?: { result: Result; heard: string }) => {
    event?.preventDefault();
    if (!card) return;
    if (result) { advance(); return; }
    if (!giveUp && !voice && !typed.trim()) { input.current?.focus(); return; }
    recognizer.current?.abort();
    setSpoken(Boolean(voice));
    const answer = voice ? voice.heard : typed;
    const outcome = voice ? voice.result : giveUp ? { ...checkAnswer(card, "", true), verdict: "wrong" as const, counted: false } : checkAnswer(card, typed, settings.strictAccents);
    setResult(outcome);
    const learned = outcome.counted && !peeked.current;
    const combo = learned ? round.combo + 1 : 0;
    const recorded = remember(memory, card, learned);
    commitMemory({ ...recorded, best: Math.max(recorded.best, combo) });
    doneRef.current += 1;
    setRound({
      ...round,
      done: round.done + 1,
      right: round.right + (learned ? 1 : 0),
      combo,
      bestCombo: Math.max(round.bestCombo, combo),
      misses: learned ? round.misses : [...round.misses, { card, typed: giveUp ? "" : answer.trim(), expected: outcome.expected }],
    });
    if (!learned) {
      if (!queue.current) retry.current.push({ card, wait: 3 });
      else queue.current.splice(Math.min(3, queue.current.length), 0, card);
    } else if (outcome.verdict === "correct") {
      advanceTimer.current = window.setTimeout(advance, 750);
    }
  };

  /** Answer out loud: interim words fill the field, the final guesses are checked at once. */
  const listen = () => {
    const Speech = recognizerClass();
    if (!Speech || !card || result) return;
    if (listening) { recognizer.current?.abort(); return; }
    const rec = new Speech();
    rec.lang = "es-ES";
    rec.interimResults = true;
    rec.maxAlternatives = 5;
    rec.continuous = false;
    let finished = false;
    rec.onresult = (event) => {
      const last = event.results[event.results.length - 1];
      const guesses = Array.from({ length: last.length }, (_, index) => last[index].transcript);
      setTyped((guesses[0] ?? "").trim().toLowerCase());
      if (last.isFinal && !finished) {
        finished = true;
        const voice = checkSpoken(card, guesses);
        setTyped(voice.heard);
        submit(undefined, false, voice);
      }
    };
    rec.onerror = (event) => {
      if (event.error === "not-allowed" || event.error === "service-not-allowed") setMicNote(t.micBlocked);
      else if (event.error === "no-speech") setMicNote(t.micNothing);
      else if (event.error !== "aborted") setMicNote(t.micError);
    };
    rec.onend = () => { setListening(false); recognizer.current = null; };
    recognizer.current = rec;
    setMicNote("");
    setTyped("");
    try { rec.start(); setListening(true); } catch { setMicNote(t.micError); }
  };

  const copyLink = async () => {
    const url = `${window.location.origin}${en ? TRAINER_PATH_EN : TRAINER_PATH}?${shareQuery(settings.set === "lista" ? { ...settings, list: parsedList.verbs } : settings)}`;
    try { await navigator.clipboard.writeText(url); setCopied(true); window.setTimeout(() => setCopied(false), 2200); } catch { window.prompt(t.copyPrompt, url); }
  };

  const tense = card ? TENSE_BY_KEY.get(card.tense) : null;
  const progress = limit ? Math.min(100, Math.round((round.done / limit) * 100)) : 0;
  const elapsed = Math.max(1, Math.round(((endedAt || round.startedAt) - round.startedAt) / 1000));

  return (
    <div className="vt-app" data-screen={screen}>
      {screen === "setup" && (
        <div className="vt-setup">
          <section className="vt-panel vt-choose" aria-labelledby="vt-choose-title">
            <h2 id="vt-choose-title" className="vt-h">{t.choose}</h2>
            {notice && <p className="vt-notice" role="status">{notice}</p>}

            <p className="vt-label">{t.tenses}</p>
            <div className="vt-moods">
              {MOODS.map((mood) => (
                <div className="vt-mood" key={mood} data-mood={mood}>
                  <span className="vt-mood-name">{t.moods[mood]}</span>
                  <div className="vt-chips">
                    {DRILL_TENSES.filter((item) => item.mood === mood).map((item) => {
                      const on = settings.tenses.includes(item.key);
                      const locked = item.pro && !pro;
                      return (
                        <button type="button" key={item.key} className="vt-chip" aria-pressed={on} data-locked={locked || undefined} onClick={() => toggleTense(item.key)}>
                          {locked && <span aria-hidden="true" className="vt-lock">🔒</span>}{tenseName(t, item.key).short}
                          {locked && <span className="vt-sr"> (PRO)</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <p className="vt-label">{t.verbs}</p>
            <div className="vt-sets" role="radiogroup" aria-label={t.verbs}>
              {VERB_SETS.map((set) => {
                const locked = set.pro && !pro;
                return (
                  <button type="button" role="radio" aria-checked={settings.set === set.key} key={set.key} className="vt-set" data-locked={locked || undefined} onClick={() => chooseSet(set.key)}>
                    <b>{locked && <span aria-hidden="true" className="vt-lock">🔒</span>}{setName(t, set.key).label}{set.key === "todos" && en ? ` (${formatCount(VERB_TOTAL, ",")})` : ""}</b>
                    <small>{setName(t, set.key).hint}</small>
                  </button>
                );
              })}
            </div>
            {settings.set === "lista" && (
              <div className="vt-list">
                <label htmlFor="vt-list-input" className="vt-sr">{t.listLabel}</label>
                <textarea id="vt-list-input" rows={2} lang="es" spellCheck={false} autoCapitalize="off" placeholder={t.listPlaceholder} value={listText} onChange={(event) => setListText(event.target.value)} />
                <small>
                  {t.verbCount(parsedList.verbs.length)}
                  {!pro && parsedList.verbs.length > FREE_LIST_LIMIT && t.freeListCap(FREE_LIST_LIMIT)}
                  {parsedList.unknown.length > 0 && t.unknown(parsedList.unknown.slice(0, 5).join(", "))}
                </small>
              </div>
            )}

            {lockedHint && <ProNote t={t} what={lockedHint} onClose={() => setLockedHint("")} />}

            <div className="vt-options">
              <label className="vt-switch"><input type="checkbox" checked={settings.vosotros} onChange={(event) => updateSettings({ vosotros: event.target.checked })} /> <span>{t.vosotros}</span></label>
              <label className="vt-switch"><input type="checkbox" checked={settings.strictAccents} onChange={(event) => updateSettings({ strictAccents: event.target.checked })} /> <span>{t.strict}</span></label>
              <div className="vt-length" role="radiogroup" aria-label={t.roundLength}>
                {ROUND_LENGTHS.map((length) => (
                  <button type="button" role="radio" aria-checked={settings.length === length} key={length} onClick={() => updateSettings({ length })}>{length || "∞"}</button>
                ))}
              </div>
            </div>

            <div className="vt-actions">
              <button type="button" className="vt-primary" onClick={() => start()}>{t.start}</button>
              {dueHere > 0 && <span className="vt-due">{t.due(dueHere)}</span>}
              <button type="button" className="vt-ghost" onClick={copyLink}>{copied ? t.copied : t.copyLink}</button>
            </div>
            {pro && <p className="vt-pro-on">{via === "pase" ? t.passOn : t.proOn}</p>}
          </section>

          <StatsPanel t={t} stats={stats} best={memory.best} verbHref={verbHref} tenseShort={(key) => tenseName(t, key).short} />
        </div>
      )}

      {screen === "drill" && card && tense && (
        <section className="vt-panel vt-drill" aria-label={t.practice}>
          <div className="vt-drill-top">
            <button type="button" className="vt-link" onClick={finish}>{t.finish}</button>
            <div className="vt-meter" aria-hidden={!limit}>
              {limit ? <i style={{ width: `${progress}%` }} /> : null}
            </div>
            <span className="vt-count">{limit ? `${Math.min(round.done + (result ? 0 : 1), limit)} / ${limit}` : round.done}</span>
            {round.combo >= 3 && <span className="vt-combo" aria-label={t.inARow(round.combo)}>🔥 {round.combo}</span>}
          </div>

          <form className="vt-card" data-mood={tense.mood} data-verdict={result?.verdict} onSubmit={submit}>
            <span className="vt-tense">{tenseName(t, card.tense).label}</span>
            {t.theory && (
              <button type="button" className="vt-theory-btn" onClick={() => { if (!result) peeked.current = true; setTheoryOpen(true); }} aria-haspopup="dialog">
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M5 4.5A2.5 2.5 0 0 1 7.5 2H19a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H7.5a.5.5 0 0 0 0 1H19a1 1 0 1 1 0 2H7.5A2.5 2.5 0 0 1 5 19.5v-15Z"/></svg>
                {t.theory}
              </button>
            )}
            <p className="vt-verb" lang="es">{card.verb}</p>
            {en && VERB_GLOSS[card.verb] && <p className="vt-gloss">{VERB_GLOSS[card.verb]}</p>}
            <p className="vt-person" lang="es">{personLabel(card.tense, card.person)}</p>
            <div className="vt-answer">
              {answerPrefix(card.tense) && <span className="vt-prefix" lang="es">{answerPrefix(card.tense)}</span>}
              <input
                ref={input} value={typed} onChange={(event) => !result && setTyped(event.target.value)} readOnly={Boolean(result)}
                aria-label={`${card.verb}, ${tenseName(t, card.tense).label}, ${personLabel(card.tense, card.person)}`}
                lang="es" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} enterKeyHint="go" placeholder={listening ? t.listening : t.placeholder} size={8}
              />
              {canSpeak && (
                <button type="button" className="vt-mic" data-on={listening || undefined} onClick={listen} disabled={Boolean(result)} aria-pressed={listening} aria-label={listening ? t.listening : t.speak} title={t.speak}>
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 15a3.5 3.5 0 0 0 3.5-3.5v-6a3.5 3.5 0 1 0-7 0v6A3.5 3.5 0 0 0 12 15Zm6-3.5a1 1 0 1 0-2 0 4 4 0 0 1-8 0 1 1 0 1 0-2 0 6 6 0 0 0 5 5.91V20H8.5a1 1 0 1 0 0 2h7a1 1 0 1 0 0-2H13v-2.59a6 6 0 0 0 5-5.91Z"/></svg>
                </button>
              )}
            </div>
            {canSpeak && !result && !listening && !micNote && <p className="vt-hint">{t.speakHint}</p>}
            {micNote && !result && <p className="vt-mic-note" role="status">{micNote}</p>}
            <div className="vt-feedback" aria-live="polite">
              {result?.verdict === "correct" && <p className="vt-ok"><span className="vt-ok-icon" aria-hidden="true">✓</span>{t.great}</p>}
              {result && result.verdict !== "correct" && spoken && typed && <p className="vt-heard">{t.heard} <s lang="es">{typed}</s></p>}
              {result && result.verdict !== "correct" && (
                <>
                  <p className="vt-bad">
                    {result.verdict === "accent" ? (result.counted ? t.accentOk : t.accentBad) : typed.trim() ? t.wrong : t.answerIs}
                  </p>
                  <p className="vt-expected" lang="es">
                    {answerPrefix(card.tense) && `${answerPrefix(card.tense)} `}
                    {diffMarks(typed.trim().toLowerCase(), result.expected).map((part, index) => part.miss ? <mark key={index}>{part.text}</mark> : <span key={index}>{part.text}</span>)}
                  </p>
                  <table className="vt-row">
                    <tbody>
                      {tenseRow(card, settings.vosotros).map((row) => (
                        <tr key={row.person} data-current={row.current || undefined}><th scope="row">{row.person}</th><td lang="es">{row.form}</td></tr>
                      ))}
                    </tbody>
                  </table>
                  <a className="vt-link" href={verbHref(card.verb)} target="_blank" rel="noopener">{t.seeVerb(card.verb)}</a>
                </>
              )}
            </div>

            <div className="vt-card-actions">
              {!result && <button type="button" className="vt-ghost" onClick={() => submit(undefined, true)}>{t.dontKnow}</button>}
              <button type="submit" className="vt-primary">{result ? (result.verdict === "correct" ? t.next : t.continue) : t.check}</button>
            </div>
          </form>
          {theoryOpen && t.theory && <TheorySheet t={t} card={card} vosotros={settings.vosotros} label={tenseName(t, card.tense).label} mood={tense.mood} onClose={() => { setTheoryOpen(false); window.setTimeout(() => input.current?.focus(), 30); }} />}
        </section>
      )}

      {screen === "summary" && (
        <section className="vt-panel vt-summary" aria-labelledby="vt-summary-title">
          <h2 id="vt-summary-title" className="vt-h">{round.done ? (round.right / round.done >= 0.9 ? t.flawless : round.right / round.done >= 0.6 ? t.goodRound : t.roundDone) : t.roundDone}</h2>
          <div className="vt-score">
            <div><b>{round.done ? Math.round((round.right / round.done) * 100) : 0}%</b><span>{t.correct}</span></div>
            <div><b>{round.right}/{round.done}</b><span>{t.answers}</span></div>
            <div><b>{round.bestCombo}</b><span>{t.bestStreak}</span></div>
            <div><b>{elapsed < 60 ? `${elapsed} s` : `${Math.round(elapsed / 60)} min`}</b><span>{t.time}</span></div>
          </div>
          {round.misses.length > 0 && (
            <>
              <h3 className="vt-h3">{t.toReview}</h3>
              <ul className="vt-misses">
                {round.misses.slice(0, 12).map((miss, index) => (
                  <li key={index}>
                    <span>{miss.card.verb} · {tenseName(t, miss.card.tense).short} · {personLabel(miss.card.tense, miss.card.person)}</span>
                    <b lang="es">{answerPrefix(miss.card.tense) && `${answerPrefix(miss.card.tense)} `}{miss.expected}</b>
                    {miss.typed && <s lang="es">{miss.typed}</s>}
                  </li>
                ))}
              </ul>
            </>
          )}
          <div className="vt-actions">
            {round.misses.length > 0 && <button type="button" className="vt-primary" onClick={() => start(round.misses.map((miss) => miss.card).filter((item, index, all) => all.findIndex((other) => cardKey(other) === cardKey(item)) === index))}>{t.reviewMistakes}</button>}
            <button type="button" className={round.misses.length ? "vt-ghost" : "vt-primary"} onClick={() => start()}>{t.anotherRound}</button>
            <button type="button" className="vt-link" onClick={() => setScreen("setup")}>{t.changeChoice}</button>
          </div>
          {!pro && <ProNote t={t} />}
        </section>
      )}
    </div>
  );
}

function TheorySheet({ t, card, vosotros, label, mood, onClose }: { t: TrainerCopy; card: Card; vosotros: boolean; label: string; mood: Mood; onClose: () => void }) {
  const theory = THEORY[card.tense === "subjImperfectoSe" ? "subjImperfecto" : card.tense];
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  // Portal: the trainer is a size container, which would trap a fixed overlay inside it.
  return createPortal(
    <div className="vt-sheet-wrap" onClick={onClose}>
      <div className="vt-sheet" data-mood={mood} role="dialog" aria-modal="true" aria-labelledby="vt-sheet-title" lang="es" onClick={(event) => event.stopPropagation()}>
        <div className="vt-sheet-grip" aria-hidden="true" />
        <button type="button" className="vt-sheet-close" onClick={onClose} aria-label={t.close}>×</button>
        <p className="vt-sheet-kicker">Teoría</p>
        <h2 id="vt-sheet-title" className="vt-h">{label}</h2>
        <table className="vt-theory-table">
          <caption>{card.verb}</caption>
          <tbody>
            {theoryRows(card.verb, card.tense, vosotros).map((row) => (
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
        <button type="button" className="vt-primary vt-sheet-back" onClick={onClose}>{t.theoryBack}</button>
      </div>
    </div>,
    document.body,
  );
}

function ProNote({ t, what, onClose }: { t: TrainerCopy; what?: string; onClose?: () => void }) {
  const promo = promoWeekActive();
  return (
    <aside className="vt-pro" aria-label="SpanishCue PRO">
      {onClose && <button type="button" className="vt-pro-close" onClick={onClose} aria-label={t.close}>×</button>}
      <p className="vt-pro-kicker">SpanishCue PRO</p>
      <p className="vt-pro-title">{what ? t.proLocked(what) : t.proTitle}</p>
      <ul>{t.proPoints.map((point) => <li key={point}>{point}</li>)}</ul>
      <div className="vt-pro-cta">
        <a className="vt-primary" href={promo || !t.proOffer ? "/pricing?from=entrenador-verbos" : `/acceso?oferta=descuento10&returnTo=${encodeURIComponent(t === TRAINER_COPY.en ? TRAINER_PATH_EN : TRAINER_PATH)}`}>{promo ? t.proPromo : t.proOffer ?? t.proSee}</a>
        <span>{promo ? t.proPromoThen : t.proOfferThen ?? t.proPrice}</span>
      </div>
      <p className="vt-pro-student">{t.proStudent}</p>
    </aside>
  );
}

function StatsPanel({ t, stats, best, verbHref, tenseShort }: {
  t: TrainerCopy; stats: ReturnType<typeof statsOf>; best: number; verbHref: (verb: string) => string; tenseShort: (key: TenseKey) => string;
}) {
  return (
    <section className="vt-panel vt-stats" aria-labelledby="vt-stats-title">
      <h2 id="vt-stats-title" className="vt-h">{t.progress}</h2>
      {stats.answered === 0 ? (
        <p className="vt-empty">{t.progressEmpty}</p>
      ) : (
        <>
          <div className="vt-tiles">
            <div><b>{stats.streak}</b><span>{t.streakDays(stats.streak)}</span></div>
            <div><b>{stats.accuracy}%</b><span>{t.correct}</span></div>
            <div><b>{stats.answered}</b><span>{t.answers}</span></div>
            <div><b>{stats.mastered}</b><span>{t.mastered}</span></div>
          </div>
          <p className="vt-today">{t.today(stats.today, best, stats.due)}</p>
          {stats.tenses.length > 0 && (
            <ul className="vt-bars">
              {stats.tenses.map((tense) => {
                const pct = Math.round((tense.right / tense.total) * 100);
                return (
                  <li key={tense.key}>
                    <span>{tenseShort(tense.key)}</span>
                    <i aria-hidden="true"><em style={{ width: `${pct}%` }} data-low={pct < 60 || undefined} /></i>
                    <b>{pct}%</b>
                  </li>
                );
              })}
            </ul>
          )}
          {stats.weakVerbs.length > 0 && (
            <p className="vt-weak">{t.tough} {stats.weakVerbs.map((item, index) => (
              <span key={item.verb}>{index > 0 && ", "}<a href={verbHref(item.verb)}>{item.verb}</a></span>
            ))}</p>
          )}
        </>
      )}
    </section>
  );
}
