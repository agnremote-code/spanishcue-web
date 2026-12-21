import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'altibajos', title: 'Altibajos', kicker: 'Conversación', image: '/conversation-classics/altibajos.webp', escena: 'atardecer' as const, formato: 'ascensor' as const, accent: '#c0693a' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
