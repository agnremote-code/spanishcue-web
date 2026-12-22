import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'gente-que-deja-huella', title: 'Gente que deja huella', kicker: 'Conversación', image: '/conversation-classics/gente-que-deja-huella.webp', escena: 'cine' as const, formato: 'pasaporte' as const, accent: '#1f7a6d' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
