import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'encrucijadas', title: 'Encrucijadas', kicker: 'Conversación', image: '/conversation-classics/encrucijadas.webp', escena: 'pop' as const, formato: 'poste' as const, accent: '#3f7d4e' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
