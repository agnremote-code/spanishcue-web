"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState, type CSSProperties } from "react";
import { useI18n } from "../i18n/LocaleProvider";
import { SpanishCueBrand } from "../SpanishCueBrand";
import { SECTION_ORDER, type LevelMeta, type Module, type ModuleSummary, type SectionKey } from "./curriculum/types";
import { copyFor, sectionHashes, sectionCoach, sectionIcons, sectionLabels, sectionMascots } from "./engine/copy";
import type { EngineContext } from "./engine/Exercises";
import { En, Rich } from "./engine/Rich";
import StudentUpsell from "./errors/StudentUpsell";
import {
  GoalSection,
  ListeningSection,
  PracticeSection,
  PronunciationSection,
  QuizSection,
  ReadingSection,
  SpeakingSection,
  TheorySection,
  UseInClassSection,
  VocabularySection,
  WritingSection,
} from "./engine/Sections";
import { stopAudio, warmVoices, type AudioMap } from "./engine/speech";
import { completeSection, isModuleComplete, recordQuiz, restartModule, restartSection, saveDraft, startModule, visitSection } from "./progress/model";
import type { ShareSession } from "./progress/server-adapter";
import ProgressNotice from "./progress/ProgressNotice";
import { useStudyProgress } from "./progress/useProgress";
import { answersStorageKey, createAnswerStore, sectionAnswers } from "./progress/answers";
import { useClassMode } from "./progress/class-mode";
import RestartBar from "./RestartBar";
import type { RecommendationCatalog } from "./errors/catalog";
import { useErrorLog, type Suggestion } from "./errors/useErrorLog";

export type ModulePlayerProps = {
  module: Module;
  session?: ShareSession | null;
  level: Pick<LevelMeta, "id" | "code" | "name" | "color" | "mascot" | "support">;
  objectives: { id: string; topic: string; isNew: boolean }[];
  previous: ModuleSummary | null;
  next: ModuleSummary | null;
  related: { path: string; label: string }[];
  audio?: AudioMap;
  nextLocked: boolean;
  /** Real classes per error category for this level (server-composed, no bodies). */
  recommendations?: RecommendationCatalog;
  /** PRO/owner: never shown a class they can already open. */
  fullAccess?: boolean;
  /** Spanish → English lines for this week (A1–B2 only). */
  english?: Readonly<Record<string, string>>;
};

const hashToSection = Object.fromEntries(Object.entries(sectionHashes).map(([key, hash]) => [hash, key as SectionKey]));

const emptyCatalog: RecommendationCatalog = {};
export default function ModulePlayer({ module, level, objectives, previous, next, related, audio, nextLocked, session, recommendations = emptyCatalog, fullAccess = false, english }: ModulePlayerProps) {
  const { locale } = useI18n();
  const t = copyFor(locale);
  const labels = sectionLabels[locale === "en" ? "en" : "es"];
  // Only teachers (PRO). A learner's progress is always saved.
  const [classMode, setClassMode] = useClassMode(fullAccess);
  const { state, ready, update, syncStatus, retry } = useStudyProgress(session, classMode);
  // Bumped by a restart so the open section mounts again, empty.
  const [restarts, setRestarts] = useState(0);
  const [section, setSection] = useState<SectionKey>("goal");
  // A1–B2 weeks are bilingual by default; C1–C2 stay Spanish-only.
  const hasEnglish = level.id === "a1" || level.id === "a2" || level.id === "b1" || level.id === "b2";
  const [showEnglish, setShowEnglish] = useState(hasEnglish);
  // Section names in English under the Spanish, when the interface itself is Spanish.
  const labelEn = (key: SectionKey) => (hasEnglish && showEnglish && locale !== "en" ? <span className="ae-en-line" lang="en">{sectionLabels.en[key]}</span> : null);
  const progress = state.modules[module.id];

  useEffect(() => {
    warmVoices();
    return () => stopAudio();
  }, []);

  // Resume where the learner left off, or follow a deep link.
  useEffect(() => {
    if (!ready) return;
    const fromHash = hashToSection[window.location.hash.replace("#", "")];
    const resume = fromHash ?? state.modules[module.id]?.lastSection ?? "goal";
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSection(resume);
    update((current) => startModule(current, module.id));
    // Only on first load of this module.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, module.id]);

  const go = useCallback(
    (key: SectionKey) => {
      stopAudio();
      setSection(key);
      update((current) => visitSection(current, module.id, key));
      window.history.replaceState(null, "", `#${sectionHashes[key]}`);
      document.getElementById("ae-stage")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    },
    [module.id, update],
  );

  const index = SECTION_ORDER.indexOf(section);
  const doneCount = SECTION_ORDER.filter((key) => progress?.sections[key]).length;
  const complete = isModuleComplete(progress);
  const pending = SECTION_ORDER.filter((key) => key !== "complete" && !progress?.sections[key]);

  const finishSection = () => {
    // The quiz counts only when it has been taken; its result marks it done.
    if (section !== "quiz" || progress?.quiz) update((current) => completeSection(current, module.id, section));
    const following = SECTION_ORDER[index + 1];
    if (following) go(following);
  };

  const objectiveIds = useMemo(() => module.newObjectives, [module.newObjectives]);
  const errorLog = useErrorLog(session, module.id, objectiveIds, recommendations, fullAccess, classMode);
  const onOpenSuggestion = useCallback((suggestion: Suggestion) => errorLog.logEvent("opened", suggestion.lesson.id, suggestion.category), [errorLog]);
  const onDismissSuggestion = useCallback((suggestion: Suggestion) => errorLog.dismiss(suggestion.category), [errorLog]);
  // Answers of this learner in this week, kept when moving between sections and across reloads.
  const learnerScope = session ? `${session.learnerId}.${session.level}` : "local";
  const weekAnswers = useMemo(() => {
    if (classMode) return createAnswerStore(null, "");
    let storage: Storage | null = null;
    try { storage = typeof window === "undefined" ? null : window.localStorage; } catch { storage = null; }
    return createAnswerStore(storage, answersStorageKey(learnerScope, module.id));
  }, [classMode, learnerScope, module.id]);
  // `section` is a dependency on purpose: each section gets its own list of keys.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const saved = useMemo(() => sectionAnswers(weekAnswers), [weekAnswers, section]);
  // On a student's link the server keeps the progress, so only class mode can start again.
  const canRestart = classMode || !session;
  const onClassMode = (on: boolean) => {
    stopAudio();
    window.history.replaceState(null, "", `#${sectionHashes[section]}`);
    setClassMode(on);
  };
  const onRestartSection = () => {
    stopAudio();
    saved.reset();
    update((current) => restartSection(current, module.id, section));
    setRestarts((count) => count + 1);
  };
  const onRestartWeek = () => {
    weekAnswers.clear("");
    update((current) => restartModule(current, module.id));
    setRestarts((count) => count + 1);
    go("goal");
  };
  const ctx: EngineContext = useMemo(() => ({ t, audio, showEnglish: hasEnglish && showEnglish, english, section, report: errorLog.report, onOpenSuggestion, onDismissSuggestion, saved }), [t, audio, showEnglish, hasEnglish, english, section, errorLog.report, onOpenSuggestion, onDismissSuggestion, saved]);
  const onQuizFinish = useCallback((score: number, total: number) => update((current) => recordQuiz(current, module.id, score, total)), [module.id, update]);
  const onDraft = useCallback((text: string) => update((current) => saveDraft(current, module.id, text)), [module.id, update]);

  const style = { "--ae-level": level.color } as CSSProperties;
  const levelHref = `/autoestudio/${level.id}`;

  return (
    <div className="ae-shell ae-module" style={style}>
      <header className="ae-topbar">
        <Link href="/" className="ae-brand" aria-label="SPANISHCUE">
          <SpanishCueBrand variant="compact" context={t.product.toUpperCase()} />
        </Link>
        <nav aria-label="Breadcrumb" className="ae-crumbs">
          <Link href="/autoestudio">{t.product}</Link>
          <span aria-hidden="true">›</span>
          <Link href={levelHref}>{level.code}</Link>
          <span aria-hidden="true">›</span>
          <b>
            {t.week} {module.week}
          </b>
        </nav>
        {hasEnglish && (
          <button type="button" className="ae-toggle" aria-pressed={showEnglish} onClick={() => setShowEnglish((value) => !value)}>
            EN {showEnglish ? "✓" : ""}
          </button>
        )}
      </header>

      <section className="ae-hero">
        <div className="ae-hero-copy">
          <p className="ae-kicker">
            <span className="ae-level-pill">{level.code}</span> {module.kind === "checkpoint" ? `★ ${t.checkpoint}` : `${t.week} ${module.week}`} · {module.stop.place}, {module.stop.country}
          </p>
          <h1>{module.title}</h1>
          <En text={module.title} ctx={ctx} />
          <p className="ae-hero-sub">
            <Rich text={module.subtitle} />
            <En text={module.subtitle} ctx={ctx} />
          </p>
          <div className="ae-meta">
            <span>⏱ {module.minutes} {t.minutes}</span>
            <span>
              {doneCount}/13 {t.sectionsDone}
            </span>
            {progress?.quiz && (
              <span>
                ? {progress.quiz.best}/{progress.quiz.total}
              </span>
            )}
            {complete && <span className="ae-done-pill">✓ {t.completed}</span>}
          </div>
        </div>
        <div className="ae-hero-art" aria-hidden="true">
          <img src={level.mascot} alt="" width="900" height="1350" />
        </div>
        <div className="ae-road" aria-hidden="true">
          {SECTION_ORDER.map((key, position) => (
            <i key={key} className={`${progress?.sections[key] ? "done" : ""} ${key === section ? "here" : ""}`} style={{ left: `${(position / 12) * 100}%` }} />
          ))}
        </div>
      </section>

      {(fullAccess || !session) && (
        <RestartBar t={t} canUseClassMode={fullAccess} classMode={classMode} onClassMode={onClassMode} canRestart={canRestart} onRestartSection={onRestartSection} onRestartWeek={onRestartWeek} />
      )}

      <div className="ae-layout">
        <nav className="ae-stations" aria-label={t.weekRoute}>
          <p>{t.weekRoute}</p>
          <ol>
            {SECTION_ORDER.map((key, position) => (
              <li key={key}>
                <button type="button" className={`${key === section ? "current" : ""} ${progress?.sections[key] ? "done" : ""}`} aria-current={key === section ? "step" : undefined} onClick={() => go(key)}>
                  <i>{progress?.sections[key] ? "✓" : String(position + 1).padStart(2, "0")}</i>
                  <span>{labels[key]}{labelEn(key)}</span>
                </button>
              </li>
            ))}
          </ol>
          <ProgressNotice status={syncStatus} localText={classMode ? t.classModeOn : t.progressLocal} onRetry={retry} />
        </nav>

        <main className="ae-stage" id="ae-stage" tabIndex={-1}>
          <header className="ae-stage-head">
            <span aria-hidden="true">{sectionIcons[section]}</span>
            <div>
              <small>
                {String(index + 1).padStart(2, "0")} / 13
              </small>
              <h2>{labels[section]}</h2>
              {labelEn(section)}
            </div>
            <figure className="ae-coach" aria-hidden="true">
              <figcaption>{sectionCoach[locale === "en" ? "en" : "es"][section]}{labelEn(section) && <span className="ae-en-line" lang="en">{sectionCoach.en[section]}</span>}</figcaption>
              <img key={section} src={sectionMascots[section]} alt="" width="600" height="1350" />
            </figure>
          </header>

          <div className="ae-stage-body" key={`${module.id}-${classMode ? "class" : "saved"}-${restarts}`}>
            {section === "goal" && <GoalSection module={module} objectives={objectives} ctx={ctx} levelColor={level.color} />}
            {section === "theory" && <TheorySection theory={module.theory} ctx={ctx} />}
            {section === "grammar" && <PracticeSection intro={module.grammar.intro} exercises={module.grammar.exercises} ctx={ctx} />}
            {section === "vocabulary" && <VocabularySection vocabulary={module.vocabulary} ctx={ctx} />}
            {section === "pronunciation" && <PronunciationSection pronunciation={module.pronunciation} ctx={ctx} />}
            {section === "listening" && <ListeningSection listening={module.listening} ctx={ctx} />}
            {section === "reading" && <ReadingSection reading={module.reading} ctx={ctx} />}
            {section === "practice" && <PracticeSection intro={module.practice.intro} exercises={module.practice.exercises} ctx={ctx} />}
            {section === "writing" && <WritingSection writing={module.writing} ctx={ctx} draft={progress?.writingDraft ?? ""} onDraft={onDraft} />}
            {section === "speaking" && <SpeakingSection speaking={module.speaking} ctx={ctx} />}
            {section === "useInClass" && <UseInClassSection use={module.useInClass} ctx={ctx} title={`${level.code} · ${t.week} ${module.week} · ${module.title}`} />}
            {section === "quiz" && <QuizSection items={module.quiz.items} ctx={ctx} onFinish={onQuizFinish} previous={progress?.quiz} />}
            {section === "complete" && (
              <div className="ae-complete">
                <div className={`ae-complete-banner ${complete ? "is-done" : ""}`}>
                  <img src="/brand/mascot/standing.webp" alt="" width="900" height="1350" />
                  <div>
                    <h3>{complete ? t.moduleComplete : t.finishToComplete}</h3>
                    {!complete && pending.length > 0 && (
                      <p>
                        {t.pending}:{" "}
                        {pending.map((key, position) => (
                          <span key={key}>
                            <button type="button" className="ae-link" onClick={() => go(key)}>
                              {labels[key]}
                            </button>
                            {position < pending.length - 1 ? ", " : ""}
                          </span>
                        ))}
                      </p>
                    )}
                    {progress?.quiz && (
                      <p>
                        {t.quizScore}: <b>{progress.quiz.best}/{progress.quiz.total}</b>
                      </p>
                    )}
                  </div>
                </div>
                <div className="ae-complete-grid">
                  <article>
                    <h4>{t.canNow}</h4>
                    <ul>
                      {module.complete.canNow.map((line) => (
                        <li key={line}>
                          ✓ <Rich text={line} />
                          <En text={line} ctx={ctx} />
                        </li>
                      ))}
                    </ul>
                  </article>
                  <article>
                    <h4>{t.toReview}</h4>
                    <ul>
                      {module.complete.review.map((line) => (
                        <li key={line}>
                          ↻ <Rich text={line} />
                          <En text={line} ctx={ctx} />
                        </li>
                      ))}
                    </ul>
                  </article>
                  <article className="ae-next-card">
                    <h4>{t.nextUp}</h4>
                    {next ? (
                      <>
                        <p>
                          <b>
                            {next.level.toUpperCase()} · {next.kind === "checkpoint" ? t.checkpoint : `${t.week} ${next.week}`}
                          </b>
                          <br />
                          {next.title}
                        </p>
                        <small>{next.canDo}</small>
                        {/* A teacher's student never gets a payment link (Ale, 2026-12-15): the teacher opens the next level. */}
                        {nextLocked && session ? (
                          <p className="ae-hint">🔒 Pídele a tu profe que te abra {next.level.toUpperCase()}.</p>
                        ) : (
                          <Link className="ae-primary" href={nextLocked ? `/acceso?returnTo=${encodeURIComponent(`/autoestudio/${next.level}/${next.slug}`)}` : `/autoestudio/${next.level}/${next.slug}`}>
                            {nextLocked ? `🔒 ${t.unlock}` : `${t.continue} →`}
                          </Link>
                        )}
                      </>
                    ) : (
                      <Link className="ae-primary" href="/autoestudio">
                        {t.allLevels}
                      </Link>
                    )}
                  </article>
                </div>
                {related.length > 0 && (
                  <div className="ae-related">
                    <h4>{t.related}</h4>
                    <ul>
                      {related.map((item) => (
                        <li key={item.path}>
                          <Link href={item.path}>↗ {item.label}</Link>
                          <En text={item.label} ctx={ctx} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
            <StudentUpsell module={module} section={section} catalog={recommendations} fullAccess={fullAccess || Boolean(session)} onOpen={(upsell) => errorLog.logEvent("opened", upsell.lesson.id, upsell.category)} />
          </div>

          <footer className="ae-stage-foot">
            {index > 0 ? (
              <button type="button" className="ae-ghost" onClick={() => go(SECTION_ORDER[index - 1])}>
                ← {labels[SECTION_ORDER[index - 1]]}
              </button>
            ) : previous ? (
              <Link className="ae-ghost" href={`/autoestudio/${previous.level}/${previous.slug}`}>
                ← {t.week} {previous.week}
              </Link>
            ) : (
              <span />
            )}
            {section !== "complete" ? (
              <button type="button" className="ae-primary" onClick={finishSection}>
                {progress?.sections[section] ? `${t.next}: ${labels[SECTION_ORDER[index + 1]]}` : index === SECTION_ORDER.length - 2 ? t.markDoneLast : t.markDone} →
              </button>
            ) : (
              <Link className="ae-ghost" href={levelHref}>
                {t.backToLevel}
              </Link>
            )}
          </footer>
        </main>
      </div>
    </div>
  );
}
