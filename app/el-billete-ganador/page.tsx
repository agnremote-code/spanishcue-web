import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'el-billete-ganador', title: 'El billete ganador', kicker: 'Conversación', image: '/conversation-classics/el-billete-ganador.webp', escena: 'fiesta' as const, formato: 'ruleta' as const, accent: '#e0a100' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
