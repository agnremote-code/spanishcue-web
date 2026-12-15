import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'dormir-es-un-lujo', title: 'Dormir es un lujo', kicker: 'Conversación', image: '/conversation-classics/dormir-es-un-lujo.webp', escena: 'noche' as const, formato: 'playlist' as const, accent: '#6b5bb8' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
