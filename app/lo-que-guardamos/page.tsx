import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'lo-que-guardamos', title: 'Lo que guardamos', kicker: 'Conversación', image: '/conversation-classics/lo-que-guardamos.webp', escena: 'reino' as const, formato: 'capsula' as const, accent: '#2f6690' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
