import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'volver-a-casa', title: 'Volver a casa', kicker: 'Conversación', image: '/conversation-classics/volver-a-casa.webp', escena: 'noche' as const, formato: 'gps' as const, accent: '#b8573e' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
