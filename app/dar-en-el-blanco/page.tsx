import { notFound } from 'next/navigation';
import ClassicConversationEscena from '../clasicas-ui/escenas/EscenaConversation';
import { loadClassicContent } from '../conversacion-clasica/content';

const meta = { slug: 'dar-en-el-blanco', title: 'Dar en el blanco', kicker: 'Conversación', image: '/conversation-classics/dar-en-el-blanco.webp', escena: 'atardecer' as const, formato: 'dardos' as const, accent: '#b4233c' };

export default async function Page() {
  const content = await loadClassicContent(meta.slug);
  if (!content) notFound();
  return <ClassicConversationEscena meta={meta} content={content} />;
}
