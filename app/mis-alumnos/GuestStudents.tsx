"use client";
import { useState } from "react";
import TeacherPasses from "../autoestudio/TeacherPasses";
import StudentStart from "../deberes/StudentStart";

/** The form and the list on /mis-alumnos: a new student reloads the list below it. */
export default function GuestStudents({ locale, canList }: { locale: "es" | "en"; canList: boolean }) {
  const [version, setVersion] = useState(0);
  return <>
    <StudentStart locale={locale} placement="my_students" onCreated={() => setVersion((value) => value + 1)} />
    {(canList || version > 0) && <TeacherPasses key={version} enabled guest />}
  </>;
}
