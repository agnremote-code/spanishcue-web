import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'tradiciones-que-nadie-entiende', title: 'Tradiciones que nadie entiende', kicker: 'Conversación', image: '/conversation-classics/tradiciones-que-nadie-entiende.webp', escena: 'reino' as const, formato: 'cartas' as const, accent: '#2b8a3e' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
