import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'vivir-en-la-ciudad', title: 'Vivir en la ciudad', kicker: 'Conversación', image: '/conversation-classics/vivir-en-la-ciudad.webp', escena: 'ciudad' as const, formato: 'ruleta' as const, accent: '#e8684a' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
