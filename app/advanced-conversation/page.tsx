import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

// 2026-12-04: the bespoke C1 page became a classic on the escenas engine with all
// seven levels. B2, C1 and C2 keep the original bank; A0–B1 are authored anew.
const meta = { slug: 'advanced-conversation', title: 'Preguntas que dan ganas de hablar', kicker: 'Conversación', image: '/conversation-classics/advanced-conversation.webp', escena: 'cine' as const, formato: 'stories' as const, accent: '#c2410c' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
