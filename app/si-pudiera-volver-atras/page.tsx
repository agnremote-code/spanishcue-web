import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'si-pudiera-volver-atras', title: 'Si pudiera volver atrás', kicker: 'Conversación', image: '/conversation-classics/si-pudiera-volver-atras.webp', escena: 'atardecer' as const, formato: 'polaroid' as const, accent: '#2f7d8c' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
