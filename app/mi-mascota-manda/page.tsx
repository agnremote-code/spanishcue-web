import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'mi-mascota-manda', title: 'Mi mascota manda', kicker: 'Conversación', image: '/conversation-classics/mi-mascota-manda.webp', escena: 'parque' as const, formato: 'dado' as const, accent: '#2f9a55' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
