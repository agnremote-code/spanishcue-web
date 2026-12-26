import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'un-ano-mas', title: 'Un año más', kicker: 'Conversación', image: '/conversation-classics/un-ano-mas.webp', escena: 'fiesta' as const, formato: 'velas' as const, accent: '#c2410c' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
