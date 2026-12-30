import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'como-pez-en-el-agua', title: 'Como pez en el agua', kicker: 'Conversación', image: '/conversation-classics/como-pez-en-el-agua.webp', escena: 'pop' as const, formato: 'pecera' as const, accent: '#127c8a' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
