import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'un-dia-sin-pantallas', title: 'Un día sin pantallas', kicker: 'Conversación', image: '/conversation-classics/un-dia-sin-pantallas.webp', escena: 'parque' as const, formato: 'memoria' as const, accent: '#0c8599' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
