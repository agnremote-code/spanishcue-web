import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

// 2026-12-08 (Ale): a micro-niche (pets) became a class on general adult life topics. Route and ID unchanged.
const meta = { slug: 'mi-mascota-manda', title: 'Lo que de verdad importa', kicker: 'Conversación', image: '/conversation-classics/mi-mascota-manda.webp', escena: 'parque' as const, formato: 'bingo' as const, accent: '#d9480f' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
