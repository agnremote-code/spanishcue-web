import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'pequenos-placeres', title: 'Pequeños placeres', kicker: 'Conversación', image: '/conversation-classics/pequenos-placeres.webp', escena: 'pop' as const, formato: 'chicles' as const, accent: '#d14d72' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
