import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'cambiar-de-vida', title: 'Cambiar de vida', kicker: 'Conversación', image: '/conversation-classics/cambiar-de-vida.webp', escena: 'pop' as const, formato: 'puertas' as const, accent: '#2f8f6a' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
