import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'lo-que-nadie-te-ensena', title: 'Lo que nadie te enseña', kicker: 'Conversación', image: '/conversation-classics/lo-que-nadie-te-ensena.webp', escena: 'reino' as const, formato: 'dado' as const, accent: '#3d6fb6' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
