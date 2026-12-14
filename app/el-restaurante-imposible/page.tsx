import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'el-restaurante-imposible', title: 'El restaurante imposible', kicker: 'Conversación', image: '/conversation-classics/el-restaurante-imposible.webp', escena: 'fiesta' as const, formato: 'cartas' as const, accent: '#e8590c' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
