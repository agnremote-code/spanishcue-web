import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'resenas-de-una-estrella', title: 'Reseñas de una estrella', kicker: 'Conversación', image: '/conversation-classics/resenas-de-una-estrella.webp', escena: 'atardecer' as const, formato: 'estrellas' as const, accent: '#f08c00' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
