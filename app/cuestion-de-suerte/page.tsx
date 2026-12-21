import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'cuestion-de-suerte', title: 'Cuestión de suerte', kicker: 'Conversación', image: '/conversation-classics/cuestion-de-suerte.webp', escena: 'fiesta' as const, formato: 'galleta' as const, accent: '#c8553d' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
