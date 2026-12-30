"use client";
import Link from "next/link";
import { trackMarketingEvent } from "../marketing/analytics";
import { ANNUAL_CENTS, MONTHLY_CENTS, usd } from "../site-facts";
import { HOMEWORK_WEEKS } from "./copy";
import { studentLine, studentName, useStudentStatus } from "./student-status";

/**
 * The end of the trial, said with the teacher's own student: «Ana tiene 4 errores para repasar · Seguir con Ana».
 * Real counts of their panel or nothing at all: a teacher without students sees the usual offer around it.
 */
export default function StudentOffer({ locale = "es", placement, ended = false, href = "/pricing" }: { locale?: "es" | "en"; placement: string; ended?: boolean; href?: string }) {
  const es = locale === "es";
  const student = useStudentStatus();
  if (!student) return null;
  const name = studentName(student, es), level = student.level.toUpperCase();
  const annual = usd(ANNUAL_CENTS, locale), monthly = usd(MONTHLY_CENTS, locale);
  return <div className="student-offer" data-student-offer={student.pending ? "errors" : student.started ? "started" : "waiting"}>
    <p className="student-offer-title">{studentLine(student, es)}</p>
    <p>{es
      ? `${ended && student.started ? "Su progreso está guardado. " : ""}Con PRO sigue con las ${HOMEWORK_WEEKS} semanas de ${level} y tú ves cada error antes de la clase. El mismo precio para todos tus alumnos.`
      : `${ended && student.started ? "Their progress is saved. " : ""}With PRO they keep all ${HOMEWORK_WEEKS} weeks of ${level} and you see every mistake before the lesson. The same price for all your students.`}</p>
    <Link className="student-offer-button" href={href} onClick={() => trackMarketingEvent("cta_click", { placement: `${placement}_student`, cta_type: "buy", destination: "/pricing" })}>{es ? `Seguir con ${name}: ${monthly} al mes o ${annual} al año` : `Keep going with ${name}: ${monthly} a month or ${annual} a year`}</Link>
  </div>;
}
