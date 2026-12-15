import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'nadie-es-perfecto', title: 'Nadie es perfecto', kicker: 'Conversación', image: '/conversation-classics/nadie-es-perfecto.webp', escena: 'reino' as const, formato: 'cartas' as const, accent: '#c2477a' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
