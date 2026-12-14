import { notFound } from "next/navigation";
import ClassicConversationEscena from "../clasicas-ui/escenas/EscenaConversation";
import { loadClassicContent } from "../conversacion-clasica/content";

// 2026-12-03 (Ale): the old B1 station activity had no conversation questions and a
// yellowish look. Rebuilt on the escenas engine: a bright gym, a six-station circuit
// and real questions at every level A0–C2. The old PersonalTrainer component and its
// engine stay in the folder for the historical tests; this page no longer imports them.
const meta = { slug: "entrenador-personal", title: "Entrenador personal", kicker: "Conversación", image: "/conversation-classics/entrenador-personal.webp", escena: "gimnasio" as const, formato: "circuito" as const, accent: "#ff5a3c" };


export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
