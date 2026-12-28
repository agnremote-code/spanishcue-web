import type { Metadata } from "next";
import HomeworkForTeachers from "../deberes/HomeworkForTeachers";
import { homeworkCopy, homeworkPaths } from "../deberes/copy";
import { eleMetadata } from "../material-ele/components";

const copy = homeworkCopy("es");
export const metadata: Metadata = eleMetadata(homeworkPaths.es, copy.title, copy.description);

export default function DeberesPage() {
  return <HomeworkForTeachers locale="es" />;
}
