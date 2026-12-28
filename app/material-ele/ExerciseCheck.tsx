"use client";
import { MONTHLY_CENTS, REGULAR_MONTHLY_CENTS, usd } from "../site-facts";

import { useState } from "react";
import ele from "./material-ele.module.css";
import { acceptedAnswers, gradeAnswer, type Grade } from "./exercise-answers";
import { promoWeekActive } from "../promo-config";
import { trackMarketingEvent } from "../marketing/analytics";
import ExerciseShare, { SendButtons, useStudentLink } from "./ExerciseShare";
import { resultMessage, type Mistake } from "./exercise-share";

type Item = { q: string; a: string };

const feedback: Record<Exclude<Grade, "empty">, string> = {
  right: "Correcto.",
  accent: "Casi: revisa las tildes y las mayúsculas.",
  check: "Compara con la solución.",
};

/**
 * A fill-in exercise the student can answer on the page. The server renders every
 * sentence and its answer key (inside <details>), so the page reads the same without
 * JavaScript, in print and for search engines; the inputs and the score are the
 * enhancement. A sentence with no gap stays a plain «open to see the answer» item.
 */
/**
 * With `topic` a teacher can send the exercise to a student (./ExerciseShare.tsx). Through that link (?alumno=1) the
 * same page speaks to the student: what to do first, and after checking a button that sends the result to the teacher.
 *
 * `cta={false}` leaves out the offer shown after checking; `locale="en"` shows it in English on the English pages that reuse the exercise.
 */
export default function ExerciseCheck({ items, cta = true, locale = "es", topic }: { items: Item[]; cta?: boolean; locale?: "es" | "en"; topic?: string }) {
  const es = locale === "es";
  const [values, setValues] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const gapped = items.filter((item) => item.q.includes("___"));
  const grades = new Map(gapped.map((item) => {
    const accepted = acceptedAnswers(item.q, item.a);
    const perGap = accepted.map((options, gap) => gradeAnswer(values[`${item.q}#${gap}`] ?? "", options));
    const grade: Grade = perGap.every((g) => g === "empty") ? "empty" : perGap.every((g) => g === "right") ? "right" : perGap.every((g) => g === "right" || g === "accent") ? "accent" : "check";
    return [item.q, grade] as const;
  }));
  const right = [...grades.values()].filter((grade) => grade === "right").length;
  const student = useStudentLink();
  const sharable = es && topic !== undefined && gapped.length > 0;
  const result = () => {
    const mistakes = items.flatMap((item, index): Mistake[] => {
      const grade = grades.get(item.q);
      if (grade !== "accent" && grade !== "check") return [];
      const written = item.q.split("___").slice(1).map((_, gap) => (values[`${item.q}#${gap}`] ?? "").trim() || "(vacío)").join(" · ");
      return [{ number: index + 1, question: item.q, written, solution: item.a }];
    });
    const empty = [...grades.values()].filter((grade) => grade === "empty").length;
    return resultMessage(topic ?? "", right, gapped.length, mistakes, empty, window.location);
  };
  const reset = () => { setValues({}); setChecked(false); };

  return (
    <form className={ele.exerciseForm} onSubmit={(event) => { event.preventDefault(); setChecked(true); }}>
      {sharable ? student
        ? <p className={ele.shareStudent}><strong>Tu profe te mandó este ejercicio.</strong> Escribe tu respuesta en cada hueco y pulsa «Comprobar respuestas». Después puedes mandarle el resultado. No tienes que registrarte.</p>
        : cta ? <ExerciseShare topic={topic} count={gapped.length} placement="exercise_share" lead="Manda este ejercicio a un alumno: lo hace en su teléfono, sin registrarse, y te devuelve su resultado con los errores." /> : null : null}
      <ol>
        {items.map((item, index) => {
          const parts = item.q.split("___");
          const grade = grades.get(item.q);
          const shown = checked && grade && grade !== "empty";
          return (
            <li key={item.q} data-grade={shown ? grade : undefined}>
              {parts.length > 1 ? (
                <p className={ele.exerciseSentence}>
                  {parts.map((part, gap) => (
                    <span key={gap}>
                      {part}
                      {gap < parts.length - 1 ? (
                        <input
                          type="text" autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} lang="es"
                          aria-label={`Frase ${index + 1}, hueco ${gap + 1}`}
                          value={values[`${item.q}#${gap}`] ?? ""}
                          onChange={(event) => { setValues((current) => ({ ...current, [`${item.q}#${gap}`]: event.target.value })); setChecked(false); }}
                        />
                      ) : null}
                    </span>
                  ))}
                </p>
              ) : null}
              {shown ? <p className={ele.exerciseFeedback} role="status">{feedback[grade]} {grade === "right" ? null : <><strong>Solución: </strong>{item.a}</>}</p> : null}
              <details>
                <summary>{parts.length > 1 ? "Ver la solución" : item.q}</summary>
                <p><strong>Solución: </strong>{item.a}</p>
              </details>
            </li>
          );
        })}
      </ol>
      {gapped.length ? (
        <div className={ele.exerciseActions}>
          <button type="submit">Comprobar respuestas</button>
          <button type="button" onClick={reset}>Empezar de nuevo</button>
          {checked ? <p role="status"><strong>{right} de {gapped.length}</strong> correctas.{right === gapped.length ? " ¡Todo bien!" : " Corrige las marcadas y vuelve a comprobar."}</p> : null}
        </div>
      ) : null}
      {sharable && student && checked ? (
        <div className={ele.share}>
          <p><strong>Listo: {right} de {gapped.length} correctas.</strong> Mándale el resultado a tu profe con las frases que hay que repasar.</p>
          <SendButtons text={result()} whatsapp="Mandar mi resultado por WhatsApp" copy="Copiar mi resultado" placement="exercise_result" />
        </div>
      ) : null}
      {cta && sharable && !student && checked ? <ExerciseShare topic={topic} count={gapped.length} placement="exercise_checked_share" lead="Este ejercicio ya está listo para mandárselo a un alumno: te devuelve el resultado con sus errores." /> : null}
      {cta && !student && checked && gapped.length ? (
        <aside className={ele.exerciseCta} aria-label="SpanishCue PRO">
          {es
            ? <p><strong>¿Das clases de español?</strong> Este ejercicio es una muestra: la clase completa, lista para compartir en pantalla, con teoría, audio, práctica y conversación, está en SpanishCue PRO.</p>
            : <p><strong>Do you teach Spanish?</strong> This exercise is a sample: the full lesson, ready to share on screen, with explanation, audio, practice and conversation, is in SpanishCue PRO.</p>}
          <a href="/pricing" onClick={() => trackMarketingEvent("cta_click", { placement: es ? "exercise_checked" : "exercise_checked_en", cta_type: "buy", destination: "/pricing" })}>
            {promoWeekActive()
              ? (es ? "Probar PRO · US$0,99 los primeros 10 días →" : "Try PRO · US$0.99 for the first 10 days →")
              : (es ? `Ver SpanishCue PRO · ${usd(MONTHLY_CENTS, "es")} al mes →` : `See SpanishCue PRO · ${usd(MONTHLY_CENTS, "en")}/month →`)}
          </a>
          {promoWeekActive() ? <small>{es ? `Luego ${usd(REGULAR_MONTHLY_CENTS, "es")} al mes · Cancelas cuando quieras` : `Then ${usd(REGULAR_MONTHLY_CENTS, "en")}/month · Cancel anytime`}</small> : null}
        </aside>
      ) : null}
    </form>
  );
}
