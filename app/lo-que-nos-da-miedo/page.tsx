import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'lo-que-nos-da-miedo', title: 'Lo que nos da miedo', kicker: 'Conversación', image: '/conversation-classics/lo-que-nos-da-miedo.webp', escena: 'arcade' as const, formato: 'linterna' as const, accent: '#7a4fc4' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
