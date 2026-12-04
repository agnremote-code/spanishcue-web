import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'speed-dating-de-personajes', title: 'Speed dating de personajes', kicker: 'Conversación', image: '/conversation-classics/speed-dating-de-personajes.webp', escena: 'atardecer' as const, formato: 'ruleta' as const, accent: '#d6336c' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
