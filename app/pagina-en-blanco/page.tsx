import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'pagina-en-blanco', title: 'Página en blanco', kicker: 'Conversación', image: '/conversation-classics/pagina-en-blanco.webp', escena: 'pop' as const, formato: 'calendario' as const, accent: '#2a5bd7' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
