import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'con-el-tiempo', title: 'Con el tiempo', kicker: 'Conversación', image: '/conversation-classics/con-el-tiempo.webp', escena: 'arcade' as const, formato: 'globos' as const, accent: '#2a8fbd' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
